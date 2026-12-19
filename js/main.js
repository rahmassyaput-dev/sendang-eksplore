import {isConfigured,supabase} from "./supabase.js";
import {initNavigation} from "./navigation.js";
import {renderProfile} from "./homepage.js";
import {renderTourism} from "./tourism.js";
import {renderUmkm} from "./umkm.js";
import {renderPrograms} from "./programs.js";
import {renderArticles} from "./articles.js";
import {renderGallery} from "./gallery.js";
import {renderMap} from "./map.js";
import {toast} from "./utils.js";
initNavigation();
async function load(table,order="created_at"){
 if(!isConfigured)return [];
 const {data,error}=await supabase.from(table).select("*").eq("status","published").order(order,{ascending:false});
 if(error){console.error(`Gagal memuat ${table}:`,error);return [];}
 return data||[];
}
async function start(){
 if(!isConfigured){toast("Mode pratinjau aktif. Hubungkan Supabase melalui config.js untuk memuat konten dan mengaktifkan dashboard.");return;}
 try{
  const [profiles,tourism,umkm,programs,articles,gallery]=await Promise.all([
   load("profiles"),load("tourism"),load("umkm"),load("programs","activity_date"),load("articles","published_at"),load("gallery")
  ]);
  renderProfile(profiles[0]);renderTourism(tourism);renderUmkm(umkm);
  renderPrograms(programs);renderArticles(articles);renderGallery(gallery);renderMap(tourism);
 }catch(err){console.error(err);toast(err.message||"Terjadi kendala saat memuat data.");}
}
start();
