(() => {
  const nativeSelect=document.getElementById("nativeSelect");
  const nativeNote=document.getElementById("nativeNote");
  const root=document.getElementById("customSelect");
  const trigger=document.getElementById("selectTrigger");
  const triggerIcon=document.getElementById("triggerIcon");
  const triggerLabel=document.getElementById("triggerLabel");
  const list=document.getElementById("selectOptions");
  const options=[...list.querySelectorAll('[role="option"]')];
  const customNote=document.getElementById("customNote");
  let selectedValue="";
  let activeIndex=-1;

  const iconFor={home:"⌂",about:"ⓘ",services:"ϟ",contact:"♧"};
  const labelFor={home:"Home",about:"About",services:"Services",contact:"Contact"};

  function openMenu(index=0){
    list.hidden=false;
    trigger.setAttribute("aria-expanded","true");
    activeIndex=Math.max(0,Math.min(index,options.length-1));
    highlight(activeIndex);
    options[activeIndex].focus();
  }
  function closeMenu({focusTrigger=false}={}){
    list.hidden=true;
    trigger.setAttribute("aria-expanded","false");
    options.forEach(option=>option.classList.remove("highlighted"));
    activeIndex=-1;
    if(focusTrigger) trigger.focus();
  }
  function highlight(index){
    activeIndex=(index+options.length)%options.length;
    options.forEach((option,i)=>{
      option.classList.toggle("highlighted",i===activeIndex);
      option.tabIndex=i===activeIndex?0:-1;
    });
    options[activeIndex].focus();
  }
  function choose(option){
    selectedValue=option.dataset.value;
    triggerIcon.textContent=iconFor[selectedValue];
    triggerLabel.textContent=labelFor[selectedValue];
    options.forEach(item=>item.setAttribute("aria-selected",String(item===option)));
    customNote.textContent=`Selected: ${labelFor[selectedValue]}`;
    closeMenu({focusTrigger:true});
  }

  trigger.addEventListener("click",()=>{
    if(list.hidden) openMenu(0);
    else closeMenu();
  });
  trigger.addEventListener("keydown",event=>{
    if(event.key==="ArrowDown"||event.key==="Enter"||event.key===" "){
      event.preventDefault();
      openMenu(0);
    } else if(event.key==="ArrowUp"){
      event.preventDefault();
      openMenu(options.length-1);
    }
  });
  options.forEach((option,index)=>{
    option.addEventListener("click",()=>choose(option));
    option.addEventListener("keydown",event=>{
      if(event.key==="ArrowDown"){event.preventDefault();highlight(index+1);}
      else if(event.key==="ArrowUp"){event.preventDefault();highlight(index-1);}
      else if(event.key==="Home"){event.preventDefault();highlight(0);}
      else if(event.key==="End"){event.preventDefault();highlight(options.length-1);}
      else if(event.key==="Enter"||event.key===" "){event.preventDefault();choose(option);}
      else if(event.key==="Escape"){event.preventDefault();closeMenu({focusTrigger:true});}
      else if(event.key==="Tab"){closeMenu();}
    });
  });
  document.addEventListener("pointerdown",event=>{
    if(!root.contains(event.target)&&!list.hidden) closeMenu();
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&!list.hidden) closeMenu({focusTrigger:true});
  });
  nativeSelect.addEventListener("change",()=>{
    nativeNote.textContent=`Selected: ${nativeSelect.options[nativeSelect.selectedIndex].text}`;
  });
})();
