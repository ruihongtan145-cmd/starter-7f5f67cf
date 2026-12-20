'use strict';
window.StoreSeed = function(){
 const day=(n,h=11)=>{const d=new Date();d.setDate(d.getDate()-n);d.setHours(h,20,0,0);return d.toISOString()};
 const products=[
 {sku:'ZS-26001',name:'法式通勤廓形西装',brand:'ZISHANG',category:'外套',color:'奶油白',size:'M',cost:198,price:459,stock:48,warning:8,store:'main',kind:'blazer',tone:'#ded8c7'},
 {sku:'ZS-26002',name:'醋酸垂感气质衬衫',brand:'ZISHANG',category:'上装',color:'摩卡棕',size:'M',cost:128,price:329,stock:50,warning:8,store:'main',kind:'shirt',tone:'#b4a18a'},
 {sku:'ZS-26003',name:'收腰显瘦针织连衣裙',brand:'MUSE',category:'连衣裙',color:'鼠尾草绿',size:'S',cost:168,price:399,stock:42,warning:8,store:'main',kind:'dress',tone:'#a1aa8c'},
 {sku:'ZS-26004',name:'高腰直筒垂感西裤',brand:'ZISHANG',category:'下装',color:'燕麦色',size:'M',cost:99,price:269,stock:9,warning:10,store:'main',kind:'pants',tone:'#ccc2ac'},
 {sku:'ZS-26005',name:'轻柔亲肤基础针织衫',brand:'MUSE',category:'上装',color:'雾霾蓝',size:'M',cost:89,price:239,stock:7,warning:8,store:'main',kind:'shirt',tone:'#a0acb4'},
 {sku:'ZS-26006',name:'复古小香风短外套',brand:'MUSE',category:'外套',color:'米白色',size:'S',cost:228,price:599,stock:5,warning:6,store:'main',kind:'blazer',tone:'#d9cdb7'},
 {sku:'ZS-26007',name:'法式碎花长款连衣裙',brand:'MUSE',category:'连衣裙',color:'浅杏色',size:'L',cost:149,price:369,stock:36,warning:6,store:'main',kind:'dress',tone:'#d6bba0'},
 {sku:'ZS-26008',name:'精纺羊毛阔腿裤',brand:'ZISHANG',category:'下装',color:'炭灰色',size:'L',cost:159,price:399,stock:22,warning:6,store:'main',kind:'pants',tone:'#828783'},
 {sku:'ZS-26001-B',name:'法式通勤廓形西装',brand:'ZISHANG',category:'外套',color:'奶油白',size:'M',cost:198,price:459,stock:18,warning:5,store:'branch',kind:'blazer',tone:'#ded8c7'}
 ];
 const members=[{name:'陈雨桐',phone:'13800001001',level:'铂金会员',discount:.9,size:'M',preference:'通勤、简约',note:'偏爱奶油白与质感面料',lastVisit:day(3),store:'main'},{name:'王诗涵',phone:'13800001002',level:'黄金会员',discount:.95,size:'S',preference:'法式、连衣裙',note:'周末到店较多',lastVisit:day(18),store:'main'},{name:'李欣然',phone:'13800001003',level:'普通会员',discount:1,size:'M',preference:'休闲、针织',note:'建议新品到店回访',lastVisit:day(98),store:'main'},{name:'周可欣',phone:'13800001004',level:'黄金会员',discount:.95,size:'L',preference:'通勤、西裤',note:'关注舒适度',lastVisit:day(112),store:'main'},{name:'赵悦',phone:'13800001005',level:'普通会员',discount:1,size:'S',preference:'外套',note:'',lastVisit:day(4),store:'main'}];
 const staff=[{code:'EMP001',name:'林悦',role:'店长',rate:.03,teamRate:.005,threshold:20000,highRate:.04,salary:6500,store:'main',active:true},{code:'EMP002',name:'陈晓',role:'导购',rate:.03,teamRate:0,threshold:15000,highRate:.05,salary:4500,store:'main',active:true},{code:'EMP003',name:'苏晴',role:'导购',rate:.03,teamRate:0,threshold:15000,highRate:.05,salary:4500,store:'main',active:true}];
 return {products,members,staff,stores:[{code:'main',name:'杭州·西湖旗舰店'},{code:'branch',name:'杭州·城西精品店'}],makeOrders(ps,ms,ss){const orders=[];for(let n=0;n<38;n++){const p=ps[n%3],count=n<8?2:1;const days=n<9?0:n<14?1:(n-12)*1;const amount=p.price*count;orders.push({number:'DEMO'+String(n+1).padStart(5,'0'),date:day(days,9+n%10),store:'main',memberId:n%3?ms[n%ms.length].id:'',memberName:n%3?ms[n%ms.length].name:'散客',staffId:ss[n%3].id,staffName:ss[n%3].name,items:[{productId:p.id,name:p.name,sku:p.sku,qty:count,price:p.price,cost:p.cost,refunded:0,unitNet:p.price}],amount,payment:'线下收款',demo:true,stockApplied:false,discount:1,coupon:0});}return orders;}}
};
