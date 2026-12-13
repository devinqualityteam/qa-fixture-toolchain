from packaging.version import Version

assert Version('1.2.0') > Version('1.1.0')
