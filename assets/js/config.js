/* AnyServe site settings. Edit here, then redeploy. */
window.AS={
  whatsapp:"27632321492", phone:"063 232 1492", tel:"+27632321492",                       // WhatsApp number (digits) or "" to hide every WhatsApp button
  email:"info@anyserve.co.za",
  w3key:"27871441-e2f3-4b65-80b1-3f2e40f2cb84",                        // Web3Forms access key: forms email info@ directly when set
  support:"support@anyserve.co.za",
  showPrices:true,                   // false = hide every rand amount (quote builder and helper)
  prices:{remote:350,callout:350,onsite_h:350,diag:250,virus:550,printer:350,m365:450,m365_user:150,pcsetup:550,plan_basic:700,plan_biz:1750,
    survey:500,router:650,ap:450,cable:550,switch:500,
    cctv4:6900,cctv8:11900,cam:1250,cctv_check:250,
    cloud_s:8000,cloud_m:11500,cloud_c:15000,care_s:1500,care_m:2500,care_c:3500,nas:1500,
    at_soft:6500,at_extra:2000,at_care:499,at_kds:1500,at_tv:1200,at_kiosk:2500,at_online:450,at_events:150,at_bundle:550,school:750,school_setup:2500,
    ap_spaza:3500,ap_butchery:4000,ap_shop:5500,ap_till:1500,ap_sub_y:2500,ap_sub_m:250,ap_subbig_y:4500,ap_subbig_m:450,ap_sub_till:1000,ap_sub_till_m:100,ap_replace:500,ap_pack_starter:2900,ap_pack_pro:3920,ap_starter_total:6400,
    
    pick10:150,pick25:250,wait:100,web_basic:2500,web_pro:4500,web_guest:6500,web_maint:350,web_host:150,web_page:350}
};
AS.R=function(n){return "R"+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")};
AS.P=function(id){return AS.showPrices?AS.R(AS.prices[id]):"on request"};
AS.wa=function(t){return AS.whatsapp?"https://wa.me/"+AS.whatsapp+"?text="+encodeURIComponent(t):""};
