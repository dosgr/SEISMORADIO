#!/usr/bin/env python3
"""Optional EGL/ES2 shader validation using Mesa in a headless Linux environment."""
import ctypes as c
from ctypes.util import find_library
import os
from pathlib import Path
import re

os.environ.setdefault("EGL_PLATFORM","surfaceless")
egl=c.CDLL(find_library("EGL"))
es=c.CDLL(find_library("GLESv2"))
p,i,u=c.c_void_p,c.c_int,c.c_uint


def bind(library,name,ret,*args):
    method=getattr(library,name)
    method.restype,method.argtypes=ret,args
    return method


def init():
    display=bind(egl,"eglGetDisplay",p,p)(None)
    assert display
    assert bind(egl,"eglInitialize",u,p,p,p)(display,None,None)
    assert bind(egl,"eglBindAPI",u,u)(0x30A0)
    config,found=p(),i()
    attrib=(i*9)(0x3033,1,0x3040,4,0x3024,8,0x3021,8,0x3038)
    assert bind(egl,"eglChooseConfig",u,p,p,p,i,p)(display,attrib,c.byref(config),1,c.byref(found))
    assert found.value>0
    ctx=bind(egl,"eglCreateContext",p,p,p,p,p)(display,config,None,(i*3)(0x3098,2,0x3038))
    surface=bind(egl,"eglCreatePbufferSurface",p,p,p,p)(display,config,(i*5)(0x3057,64,0x3056,64,0x3038))
    assert bind(egl,"eglMakeCurrent",u,p,p,p,p)(display,surface,surface,ctx)


def compile_shader(text,kind):
    shader=bind(es,"glCreateShader",u,u)(kind)
    source=c.c_char_p(text.encode())
    bind(es,"glShaderSource",None,u,i,p,p)(shader,1,c.byref(source),None)
    bind(es,"glCompileShader",None,u)(shader)
    valid=i()
    bind(es,"glGetShaderiv",None,u,u,p)(shader,0x8B81,c.byref(valid))
    if not valid.value:
        log=c.create_string_buffer(1024)
        bind(es,"glGetShaderInfoLog",None,u,i,p,p)(shader,len(log),None,log)
        raise AssertionError(log.value.decode())
    return shader


if __name__=="__main__":
    init()
    source=(Path(__file__).parent.parent/"src/globe.js").read_text()
    program=bind(es,"glCreateProgram",u)()
    for symbol,kind in (("vs",0x8B31),("fs",0x8B30)):
        text=re.search(rf"const {symbol}=`(.*?)`;",source,re.S).group(1)
        shader=compile_shader(text,kind)
        bind(es,"glAttachShader",None,u,u)(program,shader)
    bind(es,"glLinkProgram",None,u)(program)
    linked=i()
    bind(es,"glGetProgramiv",None,u,u,p)(program,0x8B82,c.byref(linked))
    assert linked.value
    print("Both globe shaders compiled and linked on Mesa OpenGL ES 2.")
