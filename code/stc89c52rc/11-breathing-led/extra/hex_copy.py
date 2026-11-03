# -*- coding: utf-8 -*-
# 把 PlatformIO 生成的固件复制一份到工程根目录，方便 STC-ISP 直接选取
Import("env")
import shutil, os

def copy_hex(source, target, env):
    build_dir = env.subst("$BUILD_DIR")
    for name in ("firmware.hex", "firmware.ihx"):
        src = os.path.join(build_dir, name)
        if os.path.exists(src):
            dst = os.path.join(env.subst("$PROJECT_DIR"), name)
            shutil.copyfile(src, dst)
            print("HEX copied to: %s" % dst)
            return
    print("WARNING: no hex/ihx found in %s" % build_dir)

env.AddPostAction("$BUILD_DIR/firmware.hex", copy_hex)
