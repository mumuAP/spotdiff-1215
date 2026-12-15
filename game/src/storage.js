// Preferences and local case records, also playable without storage.
export function readArchive(){
 const empty={records:[],muted:false}
 try{
  const data=JSON.parse(localStorage.getItem('gilt-guile-1'))
  return Array.isArray(data?.records)?data:empty
 }catch{return empty}
}
export function saveArchive(archive){
 try{localStorage.setItem('gilt-guile-1',JSON.stringify(archive))}catch{}
}
