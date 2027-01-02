import json, pathlib, re, urllib.request, subprocess, textwrap, datetime
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
from PIL import Image,ImageDraw,ImageFont
from pypdf import PdfReader
import qrcode, imageio_ffmpeg
P=pathlib.Path
out=P('dist')
site='https://samadshaikh8787.github.io/'
name='Samad Matin Shaikh'
email='freelancbysamad@gmail.com'
linkedin='https://www.linkedin.com/in/samad-shaikh-13596b38a'
roles=json.loads(P('src/roles.json').read_text())
template=(out/'index.html').read_text()
checks=[
 [('Confirm the symptom','Record which device is missing, the boot mode and whether the installer starts.'),('Next check','Verify the installer media and confirm the target disk identity before making any storage changes.')],
 [('Compare sources','Check the selected microphone, input level and whether the Bluetooth device provides an input profile.'),('Verify recovery','Record a short sample and play it back to check clarity and clipping.')],
 [('Evidence to collect','Record host, timestamp, operating system, affected service and patch status. Separate lab observations from assumptions about production systems.'),('Remediation and validation','Apply the supported fix, retire SMBv1 and verify service compatibility and access restrictions.')],
 [('Evidence threshold','An HTTP success response alone cannot confirm a vulnerability. Record the context, observable response and whether there was any execution.'),('Disposition','Mark this observation as unconfirmed. Keep sensitive request data out of the handoff.')],
 [('Observed impact','The challenge ended with root-level privileges. Three flags were recovered within the training environment.'),('Remediation review','Remove exposed files, review privileged binaries and confirm that routine accounts have only the permissions they need.')],
 [('Observed impact','Both isolated systems allowed access beyond the original account. The findings apply to these lab machines only.'),('Follow-up','Check the CMS inventory, update unsupported components and review delegated privileges. Confirm remediation in a separate retest.')]]
for key,r in roles.items():
    url=site+('' if key=='overview' else key+'/')
    folder=out if key=='overview' else out/key
    folder.mkdir(exist_ok=True)
    html=re.sub('<title>.*?</title>', '<title>'+name+' | '+r[0].replace('&','&amp;')+'</title>',template)
    html=re.sub('name="description"\\s+content="[^"]+"','name="description" content="'+r[1]+'"',html)
    import html as markup
    for tag,value in [('title',name+' | '+r[0]),('description',r[1]),('url',url)]:
        html=re.sub(r'((?:og|twitter):'+tag+r'"\s+content=")[^"]+"',lambda m:m[1]+markup.escape(value)+'"',html)
    schema={'@context':'https://schema.org','@type':'ProfilePage','url':url,'mainEntity':{'@type':'Person','name':name,'url':site,'sameAs':[linkedin,'https://github.com/SamadShaikh8787']}}
    html=html.replace('</head>','<link rel="canonical" href="'+url+'"><script type="application/ld+json">'+json.dumps(schema)+'</script></head>')
    (folder/'index.html').write_text(html)
    qrcode.make(url).save(out/(key+'.png'))
    for i in [-1,0,1]:
        file=out/(('Samad-Shaikh-'+key) if i<0 else ('case-'+key+'-'+str(i)))
        c=canvas.Canvas(str(file)+'.pdf',pagesize=(595,842))
        c.setTitle(name+' | '+(r[0] if i<0 else r[3+2*i]))
        y=790
        def row(s,size=11,bold=False,color='#193046',gap=5,href=None):
            global y
            font='Helvetica-Bold' if bold else 'Helvetica'
            c.setFillColor(HexColor(color));c.setFont(font,size)
            for line in simpleSplit(s,font,size,499):
                c.drawString(48,y,line)
                if href:c.linkURL(href,(48,y-2,48+c.stringWidth(line,font,size),y+size))
                y-=size*1.34
            y-=gap
        def heading(s):
            global y
            y-=9
            row(s.upper(),10,True,'#006756')
        c.setFillColor(HexColor('#007761'));c.rect(48,811,499,4,fill=1,stroke=0)
        row(name,24,True)
        row(r[0]+'  /  '+('Entry level' if i==-1 else 'Practice case'),14,True,'#006756')
        row(email,10,href='mailto:'+email,gap=2)
        row(linkedin,10,href=linkedin)
        if i<0:
            row('Available immediately  |  Pune, Mumbai or Aurangabad  |  Open to relocation',10,True)
            heading('Profile');row(r[1])
            heading('Technical skills');row(r[2])
            heading('Selected projects and personal labs')
            for j in [3,5]:
                row(r[j],12,True,gap=2);row(r[j+1])
            if key in ('overview','vapt'):
                row('Alert Replay | JavaScript',12,True,'#006756',gap=2,href=site+'exercise-labs/#replay')
                row('Matched synthetic exercise steps to alerts by host, signal and time without reusing alerts.',10)
                row('Scope Review | JavaScript',12,True,'#006756',gap=2,href=site+'exercise-labs/#scope')
                row('Checked exercise plans against scope, exclusions, time limits and stop conditions.',10)
            heading('Training and certificates')
            row('Deloitte Cyber Job Simulation via Forage | December 2026')
            row('Getting Started in Cybersecurity 3.0 | Fortinet Training Institute | May 2026')
            row('Certified Cyber Security Expert | Nixsecura Services | April 2026 | 100+ hours')
            heading('Education')
            row('Advance Diploma in Web Designing | MCCE | 93%, Grade A++ | 2022')
            row('Higher Secondary Certificate | H.D. Urdu High School & College | 2021-22')
        else:
            heading('Personal lab / '+str(i+1));row(r[3+i*2],21,True);row(r[4+i*2],13)
            for title,body in checks[{'overview':[0,2],'it-support':[0,1],'soc':[2,3],'vapt':[4,5]}[key][i]]:
                heading(title);row(body,13)
            heading('Scope');row('Personal practice summary. Follow-up steps are recommendations. No client data or production access was involved.')
            row('Read the portfolio',11,True,'#006756',href=url)
        print(file,y)
        assert y>24
        c.save()
        pdf=PdfReader(str(file)+'.pdf')
        assert len(pdf.pages)==1
        body=pdf.pages[0].extract_text()
        assert name in body and email in body and linkedin in body
        assert not re.search(r'\\d{10}|CCSE0|MCCE2',body)
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'SamadPortfolio'}),timeout=12).read().decode()
user='SamadShaikh8787'
api='https://api.github.com/users/'+user
feed=dict(date=str(datetime.date.today()),repos=[],notes=[],days=[],count=0)
try:
    repos=json.loads(get(api+'/repos?sort=pushed&per_page=100'))
    feed['count']=len(repos)
    feed['repos']=[x['name'] for x in repos if not x['fork']][:4]
    (out/'activity.json').write_text(json.dumps(feed))
    try:
        calendar=get('https://github.com/users/'+user+'/contributions')
        feed['days']=sorted([re.search('data-date="([0-9-]+)"',t)[1]+' • level '+re.search('data-level="([0-4])"',t)[1] for t in re.findall('<td[^>]+>',calendar) if 'data-date="' in t and 'data-level="' in t])[-98:]
    except Exception as e: print(e)
    try:
        items=json.loads(get('https://api.github.com/repos/SamadShaikh8787/Cybersecurity-CTF-Penetration-Testing-Lab-Writeups/contents'))
        feed['notes']=[[x['name'].replace('-',' '),x['html_url']] for x in items if x['type']=='dir' and not x['name'].startswith('.')][:6]
    except Exception as e: print(e)
    print(feed['count'],len(feed['days']),len(feed['notes']))
    (out/'activity.json').write_text(json.dumps(feed))
except Exception as e: print(e)
font='/usr/share/fonts/truetype/dejavu/DejaVuSans'
for i,(title,body) in enumerate([(name,'I am looking for my first role in IT support or cybersecurity.'),('Hands-on practice','I troubleshoot Windows and Ubuntu systems and document security findings in isolated labs.'),('Available immediately','I am open to roles in Pune, Mumbai and Aurangabad. Reach me at '+email)]):
    im=Image.new('RGB',(1280,720),'#091721');d=ImageDraw.Draw(im)
    d.rectangle((84,96,238,104),fill='#3ddc97')
    for y,txt,size in [(146,'SAMAD SHAIKH     /     0'+str(i+1)+'   OF   03',24),(242,title,62),(360,textwrap.fill(body,47),38),(610,'samadshaikh8787.github.io',24)]:
        d.multiline_text((84,y),txt,font=ImageFont.truetype(font+('-Bold' if y==242 else '')+'.ttf',size),fill='#3ddc97' if size==24 else '#ffffff',spacing=14)
    im.save('/tmp/intro%d.png'%i)
subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-framerate','1/5','-start_number','0','-i','/tmp/intro%d.png','-r','24','-t','15','-pix_fmt','yuv420p','-movflags','+faststart',str(out/'intro.mp4')],check=True)

(out/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+site+'sitemap.xml\n')
(out/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+site+('' if k=='overview' else k+'/')+'</loc></url>' for k in roles)+'</urlset>')
