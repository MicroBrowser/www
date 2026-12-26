const version = "0.1.1";
const releases = "https://github.com/MicroBrowser/Micro/releases";

export const windowsRelease = {
  version,
  date: "2026-12-26",
  downloadMB: "10.70",
  installedMB: "17.14",
  installer: releases + "/download/v" + version + "/Micro-Windows-x64-setup.exe",
  notes: releases + "/tag/v" + version,
  changelog: "/release-notes#v" + version.replaceAll(".", "-"),
};
