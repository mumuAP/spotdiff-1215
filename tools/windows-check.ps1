# Local rendering fallback for Windows hosts without a working Chromium subprocess.
$ErrorActionPreference='Stop'
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
node tools/legacy-render.mjs
if($LASTEXITCODE){throw 'Compilation failed'}
Add-Type -AssemblyName System.Windows.Forms
if(-not ('GalleryBrowser' -as [type])){
 Add-Type -TypeDefinition @"
using System;
public class GalleryBrowser {
 public static object Load(string path){
  object page=Activator.CreateInstance(Type.GetTypeFromProgID("htmlfile"));
  ((System.Runtime.InteropServices.ComTypes.IPersistFile)page).Load(path,0);
  return page;
 }
}
"@
}
function Open-GalleryView([string]$name){
 $page=[GalleryBrowser]::Load((Resolve-Path -LiteralPath "out/$name.html").Path)
 for($j=0;$j -lt 400;$j++){
  [Windows.Forms.Application]::DoEvents()
  if($page.getElementById('result').value){break}
  Start-Sleep -Milliseconds 8
 }
 $status=$page.getElementById('result').value
 if($status -ne 'done'){throw "$name render failed $status"}
 return ,$page
}
$played=Open-GalleryView 'flow'
Write-Output 'MSHTML input and render flow passed'
$shots=Get-Content -Raw shots.json | ConvertFrom-Json
for($i=0;$i -lt 6;$i++){
 $doc=Open-GalleryView "view$i"
 $audit=$doc.getElementById('audit').value | ConvertFrom-Json
 Write-Output "View $i pixel counts $($audit.pixels) spill $($audit.spill)"
 if($audit.spill -ne 0 -or ($audit.pixels | Measure-Object -Minimum).Minimum -le 200){throw 'Invalid target'}
 $canvas=$doc.getElementById('screen')
 $quality=0.82
 do {
  $jpeg=$canvas.toDataURL('image/jpeg',$quality)
  $data=[Convert]::FromBase64String($jpeg.Split(',')[1])
  $quality-=0.02
 }while($data.Length -gt 240000 -and $quality -gt 0.35)
 if($data.Length -gt 240000){throw 'Oversize screenshot'}
 [IO.File]::WriteAllBytes((Join-Path $PWD "out/view$i.jpg"),$data)
}
for($i=0;$i -lt 4;$i++){
 Copy-Item -LiteralPath "out/view$i.jpg" -Destination ("screenshots/"+$shots[$i].name)
}
