"""Test a clean relocated source copy with access to the working checkouts denied."""
from pathlib import Path
import datetime,json,os,shutil,subprocess,sys,tempfile
ROOT=Path(__file__).resolve().parents[1]
def main():
    base_python=getattr(sys,'_base_executable',sys.executable)
    denied=['D:/projects/martian-revision','D:/projects/martian-cylinder',str(ROOT)]
    completed=[]
    with tempfile.TemporaryDirectory(prefix='sol3556-relocation-') as temporary:
        directory=Path(temporary).resolve()
        assert directory.is_relative_to(Path(tempfile.gettempdir()).resolve())
        for name in ['public','tools','tests','source-documents']:
            shutil.copytree(ROOT/name,directory/name,ignore=shutil.ignore_patterns('__pycache__','*.pyc'))
        (directory/'qa').mkdir()
        for name in ['package.json','package-lock.json','requirements.lock','bundle-manifest.json','README.md','LICENSE-code.txt','LICENSE-documents.txt']:
            shutil.copy2(ROOT/name,directory/name)
        if (ROOT/'integrity-manifest.json').exists():shutil.copy2(ROOT/'integrity-manifest.json',directory/'integrity-manifest.json')
        guard=directory/'guard';guard.mkdir()
        guard_code='''import os,sys
DENIED=__DENIED__
def audit(event,args):
    if event not in ('open','os.listdir','os.scandir','os.chdir') or not args:return
    value=args[0]
    if not isinstance(value,(str,bytes,os.PathLike)):return
    path=os.path.normcase(os.path.abspath(os.fsdecode(value)))
    for denied in DENIED:
        root=os.path.normcase(os.path.abspath(denied))
        if path==root or path.startswith(root+os.sep):raise RuntimeError('Isolation test denied checkout access: '+path)
sys.addaudithook(audit)
'''.replace('__DENIED__',repr(denied))
        (guard/'sitecustomize.py').write_text(guard_code)
        environment=os.environ.copy();environment.update(PYTHONPATH=str(guard),PYTHONDONTWRITEBYTECODE='1',SOL3556_TEST_PORT='8768',SOL3556_PYTHON=base_python)
        python=directory/('.venv/Scripts/python.exe' if os.name=='nt' else '.venv/bin/python')
        npm=shutil.which('npm.cmd' if os.name=='nt' else 'npm');assert npm,'npm is required for the browser acceptance test'
        commands=[('new-python-environment',[base_python,'-m','venv',str(directory/'.venv')]),
                  ('locked-python-install',[str(python),'-m','pip','install','--disable-pip-version-check','-r','requirements.lock']),
                  ('locked-browser-test-install',[npm,'ci','--ignore-scripts']),
                  ('bundle-integrity',[base_python,'tools/verify_bundle.py']),
                  ('canonical-regeneration',[str(python),'tools/regenerate.py','--check']),
                  ('canonical-source-test',[str(python),'tests/prediction-source.py']),
                  ('relocated-browser-test',['node','tests/browser.mjs'])]
        for label,command in commands:
            print(label,flush=True)
            run=subprocess.run(command,cwd=directory,env=environment,capture_output=True,text=True)
            completed.append(dict(check=label,passed=run.returncode==0))
            if run.returncode:
                print(run.stdout[-5000:]+run.stderr[-5000:]);raise RuntimeError(label+' failed')
        shutil.copy2(directory/'qa/browser-tests.json',ROOT/'qa/relocated-browser-tests.json')
        shutil.copy2(directory/'qa/regeneration-check.json',ROOT/'qa/relocated-regeneration-check.json')
        for width in [360,430,1440]:
            shutil.copy2(directory/f'qa/chromium-{width}.png',ROOT/f'qa/relocated-{width}.png')
        record=dict(passed=True,checked_at_utc=datetime.datetime.now(datetime.timezone.utc).isoformat(),
            original_checkouts_denied=denied,fresh_python_environment=True,fresh_npm_install=True,
            shared_resources='System Python/Node, package download cache and installed Playwright browser cache; no source environment or node_modules copied.',
            checks=completed,relocated_copy_removed_after_test=True)
        (ROOT/'qa/relocation-test.json').write_text(json.dumps(record,indent=2)+'\n')
    print('PASS: relocated copy, fresh environments, blocked original checkout access, canonical regeneration and browser acceptance.')
if __name__=='__main__':main()
