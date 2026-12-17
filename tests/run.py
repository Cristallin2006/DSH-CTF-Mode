#!/usr/bin/env python3
"""Run isolated synthetic regressions. No external model or target requests."""
import os
from pathlib import Path
import shutil
import subprocess
import sys

root = Path(__file__).resolve().parent.parent
env = dict(os.environ)
for key in ('DSH_HOME', 'DSH_ANALYSIS_STATE'):
    env.pop(key, None)
node = shutil.which('node')
if not node:
    sys.exit('Node.js 24 is required')
names = ['ctf-ui', 'ctf-mode', 'contract', 'feedback', 'invariants', 'resolution', 'shutdown', 'skill-delivery-unit', 'reliability', 'reference-policy-unit', 'collaborative-memory', 'target-map', 'long-tasks', 'knowledge-library', 'memory-schema']
if '--native' in sys.argv:
    if not env.get('DSH_NATIVE_PACKAGE_ROOT'):
        sys.exit('Set DSH_NATIVE_PACKAGE_ROOT to the installed DSH 0.3.0 @deepseek-ai/dsh package')
    names += ['skill-delivery', 'memory-collab-native']
if '--native-legacy' in sys.argv:
    if not env.get('DSH_NATIVE_PACKAGE_ROOT'):
        sys.exit('Set DSH_NATIVE_PACKAGE_ROOT to the installed legacy DSH 0.2.x @deepseek-ai/dsh package')
    names += ['ctf-ui-native', 'ctf-mode-native', 'reload', 'idle-native', 'native', 'reference-delivery', 'collaborative-native', 'target-map-native', 'long-tasks-native', 'knowledge-library-native', 'windows-materials-native', 'local-materials-native', 'relay-materials-native', 'runtime-materials-native', 'web-materials-native', 'beam-materials-native', 're-lab-materials-native', 're-owner-native', 're-static-native']
for name in names:
    print(f'Running {name}', flush=True)
    result = subprocess.run([node, str(root/'tests'/f'{name}.mjs')], cwd=root, env=env)
    if result.returncode:
        sys.exit(result.returncode)
print(f'Passed {len(names)} synthetic regression groups')
