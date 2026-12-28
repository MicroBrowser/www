const version = "0.2.0";
const releases = "https://github.com/MicroBrowser/Micro/releases";

export const windowsRelease = {
  version,
  date: "2026-12-28",
  downloadMB: "11.38",
  installedMB: "17.84",
  installer: releases + "/download/v" + version + "/Micro-Windows-x64-setup.exe",
  notes: releases + "/tag/v" + version,
  changelog: "/release-notes#v" + version.replaceAll(".", "-"),
};
