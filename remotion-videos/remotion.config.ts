import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// ffmpeg 路径通过环境变量 FFMPEG_PATH 指定（见 render 命令），
// 避免不同 Remotion 版本 Config API 差异导致报错。
