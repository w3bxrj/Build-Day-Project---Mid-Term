// Elements :-


const txtArea = document.querySelector("#textBox");
const copy = document.querySelector("#copyBtn");
const paste = document.querySelector("#pasteBtn");
const copyMsg = document.querySelector("#statusMsgCopy");
const pasteMsg = document.querySelector("#statusMsgPaste");
const historyList = document.querySelector(".historyList");
const clear = document.querySelector("#clearBtn");

// History Roll-Back :-


document.addEventListener("DOMContentLoaded", ()=>{
    
    
    const dataStored = localStorage.getItem("clipboardHistory");
    
    if(dataStored)
        {
            const historyArr = JSON.parse(dataStored);
            
            historyArr.reverse().forEach(txt => historyAdd(txt,false));
        }
        
    });


    
// Copy Funcn :-


copy.addEventListener('click', async ()=>{

    const txt = txtArea.value;

    if(!txt)
    {
        showStatus("Nothing to copy !!!");
        return;
    }

    if(!navigator.clipboard)
    {
        showStatus("Check url, its not safe ! API ERROR 🚫");
        return;
    }

    try
    {
        await navigator.clipboard.writeText(txt);
        showStatus("Copied to Clipboard Successfully ! ✔️");

        historyAdd(txt);

    }
    catch(err)
    {
        showStatus("Failed to Copy ): ❌");
        console.log('Error:',err);
    }

});


// Paste Funcn :-


paste.addEventListener('click', async ()=>{

    try
    {
        const txt = await navigator.clipboard.readText();

        txtArea.value = txt;

        showStatus("Pasted From Clipboard ! 📥");

        historyAdd(txt, true);
    }
    catch(err)
    {
        showStatus("Permission Denied 😥");
        console.log(err);
    }
});


// Msg display Funcn :-

function showStatus(msg)
{
    if(copyMsg) // crash de raha hai , fix krna padega !!!
    {

        copyMsg.textContent = msg;
        copyMsg.classList.add('visible');
        
        setTimeout(()=>{
            copyMsg.classList.remove('visible');
        },2000);

    }
}



// Added Features after basic model :-



// History Feature :-


function historyAdd(txt, storageSave = true){

    if(historyList.firstElementChild && historyList.firstElementChild.textContent === txt)
        return;

    const li = document.createElement('li');
    li.textContent = txt;
    li.title = "Restore";

    li.addEventListener('click',()=>{
        txtArea.value = txt;


        txtArea.style.transition = "transform 0.1s";
        txtArea.style.transform = "scale(1.02)";

        setTimeout(()=> txtArea.style.transform = "scale(1)", 100);
    });

    historyList.prepend(li);

    if(historyList.children.length > 5)
    {
        historyList.removeChild(historyList.lastElementChild);
    }

    if(storageSave)
        updateStorage();
}


// Clear Clipboard Func :-



clear.addEventListener('click',()=>{
    historyList.innerHTML = "";

    localStorage.removeItem("clipboardHistory");

    showStatus("Clipboard History Cleared 🗑️");
});


// Storage Funcn :-



function updateStorage(){
    const items = [];

    document.querySelectorAll(".historyList li").forEach(li => {
        items.push(li.textContent);
    });

    localStorage.setItem("clipboardHistory", JSON.stringify(items));
}
