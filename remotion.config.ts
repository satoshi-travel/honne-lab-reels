import { Config } from "@remotion/cli/config";

// このサンドボックスにはChromeが入っているので、それを使う(ブラウザの追加ダウンロード不要)。
// お手元のPCで書き出すときは、この2行は消して構いません。
Config.setBrowserExecutable("/usr/bin/google-chrome");
Config.setChromiumOpenGlRenderer("swangle");

// 投稿用: SNSで色が崩れにくい yuv420p で書き出す
Config.setPixelFormat("yuv420p");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setConcurrency(2);
