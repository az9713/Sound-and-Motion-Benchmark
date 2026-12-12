from pathlib import Path
import subprocess as sp
def ff(*args):
    sp.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)
def field(c,out,work):
    work=Path(work)
    for j,start in enumerate([5,3,6,20]):
        src=Path('source',f'{j}.webm')
        part=work/f's{j}.mkv'
        if not part.exists():
            ff('-ss',start,'-i',src,'-t',7,'-vf','fps=30,scale=1000:634:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2:color=0x101c21,setsar=1','-af','aresample=48000,apad','-ac',1,'-c:a','pcm_s16le','-c:v','libx264','-crf',17,'-preset','veryfast',part)
    parts=[]
    for j in range(8):
        if c['id']==6:
            v=j if j<4 else -1
            a=c['perm'][j-4] if j>=4 else -1
            mark='FILM   '+'ABCD'[j] if j<4 else 'TRACK   '+str(j-3)
            effect='anull'
        else:
            v=a=j//2
            mark=f'PAIR  {v+1}     /     TAKE  '+ 'AB'[j%2]
            effect='anull'
            if c['key'][v]!='AB'[j%2]:
                effect=['aloop=loop=1:size=336000,atrim=start_sample=18720,asetpts=PTS-STARTPTS','aloop=loop=1:size=336000,atrim=start_sample=55200,asetpts=PTS-STARTPTS','areverse','anull'][v]
                if v==3:a=2
        # All sound tracks take the same resampling, fades and final AAC encode.
        vi=['-i',work/f's{v}.mkv'] if v>=0 else ['-f','lavfi','-i','color=c=0x101c21:s=1280x720:r=30:d=7']
        ai=['-i',work/f's{a}.mkv'] if a>=0 else ['-f','lavfi','-i','anullsrc=r=48000:cl=mono:d=7']
        target=work/f'p{j}.mkv';parts.append(target)
        style="drawtext=fontfile='C\\:/Windows/Fonts/consolab.ttf':text='"+mark+"':x=32:y=23:fontsize=30:fontcolor=0xffd18a:box=1:boxborderw=12:boxcolor=0x132226"
        if v<0:style+=",drawtext=fontfile='C\\:/Windows/Fonts/georgia.ttf':text='Listen   /   0"+str(j-3)+"':x=(w-text_w)/2:y=(h-text_h)/2:fontsize=78:fontcolor=0xffebca"
        ff(*vi,*ai,'-map','0:v:0','-map','1:a:0','-vf',style,'-af',effect+',apad,atrim=duration=7,afade=in:d=0.03,afade=out:st=6.95:d=0.05','-t','7','-c:a','pcm_s16le','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-preset','veryfast',target)
    (work/'list.txt').write_text(''.join(f"file '{p.name}'\n" for p in parts))
    ff('-f','concat','-safe','1','-i',work/'list.txt','-map_metadata','-1','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',out)
