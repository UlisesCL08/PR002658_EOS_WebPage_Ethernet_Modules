<!--
function transformstr(str)
{      var arr = new Array();
        var j=0;
		var ard=" ";
		var add=str.split("",str.length);
		
        for(var i=0;i<str.length/2;i++){
			
            arr[j]=str.charAt(2*i)+str.charAt(2*i+1);
			j++;
		}
		return arr;
	}
function Str2Buf(str) {
   var ch,
   st,
   re = [];
   for (var i = 0; i < str.length; i++) {
      ch = str.charCodeAt(i); // get char
      st = []; // set up "stack"
      do {
         st.push(ch & 0xFF); // push byte to stack
         ch = ch >> 8; // shift value down by 1 byte
      } while (ch);
      // add stack contents to result
      // done because chars have "wrong" endianness
      re = re.concat(st.reverse());
   }
      // return an array of bytes
   return re;
}
function FindAndSelect(selectBox, value)
{
  var i = 0;
  for(i = 0; i < selectBox.length; i++)
  {
    if(selectBox.options[i].value == value)
    {
      selectBox.selectedIndex = i;
      return;
    }
  }
}
function stringToHex(str){
var val="";
for(var i = 0; i < str.length; i++){
if(val == "")
val = str.charCodeAt(i).toString(16);
else
val +=""+str.charCodeAt(i).toString(16);
}
return val;
}
function hexToString(str){
var val="";
str=str.replace(/ /g,"");
str=transformstr(str);
for(var i = 0; i < str.length; i++){
val += String.fromCharCode(parseInt(str[i],16));
}
return val;
}
function FindNearestAndSelect(selectBox, value)
{
  var i = 0;
  var min;
  var max;

  for(i = 0; i < selectBox.length; i++)
  {
    min = (value * 90) / 100;
    max = (value * 110) / 100;

    if((selectBox.options[i].value > min) && (selectBox.options[i].value < max))
    {
      selectBox.selectedIndex = i;
      return;
    }
  }
}
function SetFormDefaults()
{
	//FindNearestAndSelect(document.config.br, br);
	document.config.br.value = br;
	FindAndSelect(document.config.stop, sb);
	FindAndSelect(document.config.bc, bc);
	FindAndSelect(document.config.flow, fc);
	FindAndSelect(document.config.parity, par);
	FindAndSelect(document.config.tnmode, tnm);
	FindAndSelect(document.config.tnbode, tnb);
	FindAndSelect(document.config.mbtp, mbt1); 
	document.config.rtt.value = rtt;
	document.config.tlp.value = tlp;
	document.config.trp.value = trp;
	document.config.trb.value = trb;
	document.config.tim.value =tim;
	document.config.srh.value =srh;
	document.config.num.value =num;
	document.config.srz.value =srz;
	document.config.srr.value =srr;
	document.config.sru.value =sru;
	document.config.xon.value =xon;
	document.config.srg.value =srg;
	document.config.tcpstx.value =tcpstx;
	document.config.ticken.value =ticken;
	document.config.srq.value =srq;
	document.config.urh.value =urh;
	document.config.fnow.value =fnow;
	document.config.ura.value =ura;
	//document.config.srf.value = srf;
	// note: checkbox is only submitted when checked; otherwise no submit
	// value is meaningless
	if(srf == 1)
	{
		document.config.srf.checked = true;	
	}
	else
	{
		document.config.srf.checked = false;
		//document.config.srf.value = 1;
	}
			if(tlb == 1)
	{
		document.config.tlb.checked = true;	
	}
	else
	{
		document.config.tlb.checked = false;
		//document.config.srf.value = 1;
	}
		if(sri == 1)
	{
		document.config.sri.checked = true;	
	}
	else
	{
		document.config.sri.checked = false;
		//document.config.srf.value = 1;
	}
	if(srj == 1)
	{
		document.config.srj.checked = true;	
		document.config.rtt.disabled = false;
	}
	else
	{
		document.config.srj.checked = false;
		document.config.rtt.disabled = true;
		//document.config.srf.value = 1;
	}
	if(srk == 1)
	{
		document.config.srk.checked = true;	
	}
	else
	{
		document.config.srk.checked = false;
		//document.config.srf.value = 1;
	}	
		if(srl == 1)
	{
		document.getElementById("hebt").maxLength='80';	
		document.config.srl.checked = true;	
		document.config.srm.checked = false;	
	}
	else
	{
		document.getElementById("hebt").maxLength='40';	
		document.config.srl.checked = false;
		document.config.srm.checked = true;
		//document.config.srf.value = 1;
	}
			if(sro == 1)
	{
		document.getElementById("hebn").maxLength='80';	
		document.config.sro.checked = true;	
		document.config.srp.checked = false;	
	}
	else
	{
		document.getElementById("hebn").maxLength='40';	
		document.config.sro.checked = false;
		document.config.srp.checked = true;
		//document.config.srf.value = 1;
	}
				if(srs == 1)
	{
		document.config.srs.checked = true;	
		document.config.srt.checked = false;
		document.getElementById("regt").maxLength='80';	
	}
	else
	{
		document.config.srs.checked = false;
		document.config.srt.checked = true;
		document.getElementById("regt").maxLength='40';
		//document.config.srf.value = 1;
	}
		if(srn == 1)
	{
		document.config.srn.checked = true;	
	}
	else
	{
		document.config.srn.checked = false;
		//document.config.srf.value = 1;
	}
		if(urf == 1)
	{
		document.config.urf.checked = true;	
	}
	else
	{
		document.config.urf.checked = false;
		//document.config.srf.value = 1;
	}
	if(typ1 == 1)
	{
		document.getElementById("runser").style.display="table-row";
		document.getElementById("sermmod").style.display="table-row";    
	}
	else
	{
		document.getElementById("runser").style.display="none"; 
		document.getElementById("sermmod").style.display="none";   
		//document.config.srf.value = 1;
	}	
	SetIPStatf();
  	SetIPState();
	SetIPStateb();
	SetIPStatl();
	SetIPStatm();
	SetIPStatr();
	SetIPStatq();
}

function SetIPState()
{
	var tnmode = document.config.tnmode.value;
	var mbtp = document.config.mbtp.value;
	var disable;
	if((tnmode == 0)||(tnmode == 1)||(tnmode == 2)||(tnmode == 4)||(tnmode == 5)) //udp mode, tcp client, UDP server, httpd client, TCP Auto
	{
		disable = false;
	}
	else
	{
		disable = true;
	}
	document.config.trp.disabled = disable;
	document.config.url1.disabled = disable;
	if(tnmode == 0)
	   {
		 document.getElementById("tlb1").style.display="table-row";  
	   }
	   else
	   {
		document.getElementById("tlb1").style.display="none";	   
	   }
	if(tnmode == 1)
	{
		
		document.getElementById("time1").style.display="table-row";
		document.getElementById("short_link").style.display="table-row";
		document.getElementById("short_link1").style.display="table-row";
	    if(mbtp==2||mbtp==3)
		{
		document.getElementById("time2").style.display="table-row";
		document.getElementById('tnbode').value ='7';
		SetIPStateb();
		document.config.tnbode.disabled =true;
		}
		else
		{
		document.getElementById("time2").style.display="none";
		document.config.tnbode.disabled =false;
	    }
	}
	else
	{
		
		document.getElementById("time2").style.display="none";
		document.getElementById("time1").style.display="none";
		document.getElementById("short_link").style.display="none";
		document.getElementById("short_link1").style.display="none";	
		if(mbtp==2||mbtp==3)
		{
		 document.getElementById('mbtp1').value="0";
		}
	}
	if((tnmode == 1)||(tnmode == 3)) //tcp client, tcp server
	{
		disable = false;
	}
	else
	{
		disable = true;
		FindAndSelect(document.config.mbtp, 0);
	}
	document.config.mbtp.disabled = disable;

	if(tnmode != 3)
	{
		document.getElementById("clien").style.display="table-row";
		document.getElementById("tcps1").style.display="none";
	}
	else
	{
	    document.getElementById("clien").style.display="none"; 
		document.getElementById("tcps1").style.display="table-row";//"block";
		
	}
	if(tnmode != 4)
	{
		document.getElementById("hpdh1").style.display="none";
		document.getElementById("hpdh2").style.display="none";
		document.getElementById("hpdh3").style.display="none";
		document.getElementById("hpdh4").style.display="none";
		if(tnmode == 1&&(mbtp==2||mbtp==3))
		{
		;
		}
		else
		{
		document.config.tnbode.disabled =false;
		}
	}
	else
	{
	    
		document.getElementById("hpdh1").style.display="table-row";
	    document.getElementById("hpdh2").style.display="table-row";
	    document.getElementById("hpdh3").style.display="table-row";
		document.getElementById("hpdh4").style.display="table-row";
		document.getElementById('tnbode').value ='7';
		SetIPStateb();
		document.config.tnbode.disabled =true;
		
		
	}	
}
function SetIPStatf()
{
var sru = document.config.sru.value;
var srg = document.config.srg.value;
var disableb;
 if(sru==1)
{
    document.getElementById("resg2").style.display="table-row";
	document.getElementById("resg3").style.display="table-row";	
}
else 
{
    document.getElementById("resg2").style.display="none";
	document.getElementById("resg3").style.display="none";
}
if(sru==2)
{
document.getElementById("clou1").style.display="table-row";
document.getElementById("clou2").style.display="table-row";
document.getElementById('srg').value ='16';	
}
else
{
document.getElementById("clou1").style.display="none";
document.getElementById("clou2").style.display="none";
}	
if(sru==0)
{
document.config.srg.disabled = true;
}
else
{
  document.config.srg.disabled = false;	
}
}
function SetIPStatl()
{
var obj = document.getElementById('beat1');
var srl= document.config.srl.value;
var srz= document.config.srz.value;
var hebt= document.config.hebt.value;
if(obj.checked==true)
{
//-->disable=false;
document.getElementById("beat2").style.display="table-row";
document.getElementById("beat3").style.display="table-row";
document.getElementById("beat4").style.display="table-row";
document.config.srn.checked = false;
SetIPStatm();
}
else
{
document.getElementById("beat2").style.display="none";
document.getElementById("beat3").style.display="none";
document.getElementById("beat4").style.display="none";
//document.config.srn.checked =true;
}			


}
function SetIPStatm()
{
var obj = document.getElementById('beat8');
var srs= document.config.srs.value;
var srt= document.config.srt.value;
var hebn= document.config.hebn.value;
var disable;
if(obj.checked==true)
{
//-->disable=false;
document.getElementById("beat5").style.display="table-row";
document.getElementById("beat6").style.display="table-row";
document.getElementById("beat7").style.display="table-row";
document.config.srk.checked = false;
SetIPStatl();
}
else
{
document.getElementById("beat5").style.display="none";
document.getElementById("beat6").style.display="none";
document.getElementById("beat7").style.display="none";
//document.config.srk.checked = true;
}			


}
function SetIPStateb()
{
var tnmBde = document.config.tnbode.value;
var disableb;
if(tnmBde==7)
{
    document.getElementById("sockb1").style.display="none";
	document.getElementById("sockb2").style.display="none";
}
else
{
    document.getElementById("sockb1").style.display="table-row";
	document.getElementById("sockb2").style.display="table-row";	
}
}
function SetIPStath()
{
var obj = document.getElementById('srl');
var str =eval(document.getElementById('hebt')).value 
if(obj.checked==true)
{
document.getElementById("hebt").maxLength='80';	
document.getElementById('hebt').value = stringToHex(str);
document.config.srm.checked = false;	
}
else
{
document.config.srl.checked = true;	
}
}
function SetIPStati()
{
var obd = document.getElementById('srm');
var str =eval(document.getElementById('hebt')).value 

if(obd.checked==true)
{
document.getElementById("hebt").maxLength='40';	
document.getElementById('hebt').value =hexToString(str);
document.config.srl.checked = false;	
}
else
{
document.config.srm.checked = true;	
}
}

function SetIPStatg()
{
var obj = document.getElementById('sro');
var str =eval(document.getElementById('hebn')).value 
if(obj.checked==true)
{
document.getElementById("hebn").maxLength='80';		
document.getElementById('hebn').value = stringToHex(str);
document.config.srp.checked = false;	
}
else
{
document.config.sro.checked = true;	
}
}
function SetIPStatk()
{
var obd = document.getElementById('srp');
var str =eval(document.getElementById('hebn')).value 

if(obd.checked==true)
{
document.getElementById("hebn").maxLength='40';	
document.getElementById('hebn').value =hexToString(str);
document.config.sro.checked = false;	
}
else
{
document.config.srp.checked = true;	
}
}
function SetIPStats()
{
var obj = document.getElementById('srs');
var str =eval(document.getElementById('regt')).value 
if(obj.checked==true)
{
document.getElementById("regt").maxLength='80';
document.getElementById('regt').value = stringToHex(str);

document.config.srt.checked = false;	
}
else
{
document.config.srs.checked = true;	
}
}
function SetIPStatt()
{
var obd = document.getElementById('srt');
var str =eval(document.getElementById('regt')).value 

if(obd.checked==true)
{
document.getElementById('regt').value =hexToString(str);
document.getElementById("regt").maxLength='40';
document.config.srs.checked = false;
}
else
{
document.config.srt.checked = true;	

}
}
function SetIPStatq()
{
var obd = document.getElementById('srj');
var rtt = document.config.rtt.value;
if(obd.checked==true)
  {
    document.config.rtt.disabled = false;  
  }	
else
  {
    document.config.rtt.disabled = true;  
  }	    
}
function SetIPStatr()
{
var flow = document.config.flow.value;
if(flow==1||flow==8||fnow==8)
  {
	   document.getElementById("xon1").style.display="table-row"; 
    
  }	
else
  {
     document.getElementById("xon1").style.display="none"; 
  }	    
}
//-->
