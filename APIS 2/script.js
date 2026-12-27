const url="http://localhost:3000/items";
// const apikey ="d76f7b25-97b6-4d2a-a08c-37b1323106f6";
const button_add=document.querySelector(".add");
const button_del=document.querySelector(".del");
const button_upd=document.querySelector(".upd");
const form=document.querySelector(".form");
const tabl=document.querySelector(".tabl");


const updateUI=(data)=>{
    let idx=1;
    tabl.innerHTML=`<tr><th>ID</th><th>NAME</th>
                <th>SUBJECT</th>
                <th>PROGRESS</th></tr>`;
    for(const d of data){
        const td1=document.createElement("td");
        const td2=document.createElement("td");
        const td3=document.createElement("td");
        const td4=document.createElement("td");
        const tr=document.createElement("tr");
        td1.innerText=idx;
        tr.append(td1);
        idx++;
        td2.innerText=d.name;
        tr.append(td2);
        td3.innerText=d.data.subject;
        tr.append(td3);
        td4.innerText=d.data.status;
        tr.append(td4);
        tabl.append(tr);
    }
    console.log(data);
};

button_add.addEventListener("click",()=>{
    form.hidden=false;
    button_add.className="btnn add";
    button_del.className="btn del";
    button_upd.className="btn upd";
    const content=`<form class="innerform">
                <div class="innform"> 
                <div><label for="name" >NAME:</label>
                <input type="text" id="name" placeholder="Name" required></div>
                <div><label for="subject" class="lab">SUBJECT:</label>
                <input type="text" id="subject" placeholder="Subject" required></div>
                <div><label for="status" class="lab">STATUS:</label>
                <input type="text" id="status" placeholder="Status" required></div>
                </div>
                <button type="submit" class="btnn">ADD</button>
            </form>`;
            form.innerHTML=content;

            const inform=document.querySelector(".innerform");
            inform.addEventListener("submit",(eve)=>{
                eve.preventDefault();
                const name=document.querySelector("#name").value;
                const subject=document.querySelector("#subject").value;
                const status=document.querySelector("#status").value;
                post(name,subject,status);
                inform.reset();
            });
            
});


button_del.addEventListener("click",()=>{
    form.hidden=false;
    button_add.className="btn add";
    button_del.className="btnn del";
    button_upd.className="btn upd";
    const content=`<form class="innerform">
                <div class="innform"> 
                <div><label for="name">ID:</label>
                <input type="number" placeholder="Id" id="name" required></div>
                </div>
                <button type="submit" class="btnn">DELETE</button>
            </form>`;
            form.innerHTML=content;


            const inform=document.querySelector(".innerform");
            inform.addEventListener("submit",(eve)=>{
                eve.preventDefault();
                const id=document.querySelector("#name").value;
                console.log(id);
                del(id);
                inform.reset();
                // console.log(name,subject,status);
            });

    
});


button_upd.addEventListener("click",()=>{
    form.hidden=false;
    button_add.className="btn add";
    button_del.className="btn del";
    button_upd.className="btnn upd";
    const content=`<form class="innerform">
                <div class="innform">   
                <div><label for="name">ID:</label>
                <input type="text" id="id" placeholder="Id" required></div>
                <div><label for="name" class="lab">NAME:</label>
                <input type="text" id="name" placeholder="Name" required></div>
                <div><label for="subject" class="lab">SUBJECT:</label>
                <input type="text" id="subject" placeholder="Subject" required></div>
                <div><label for="status" class="lab">STATUS:</label>
                <input type="text" id="status" placeholder="Status" required></div>
                </div>
                <button type="submit" class="btnn">UPDATE</button>
            </form>`;
            form.innerHTML=content;

            const inform=document.querySelector(".innerform");
            inform.addEventListener("submit",(eve)=>{
                eve.preventDefault();
                const id=document.querySelector("#id").value;
                const name=document.querySelector("#name").value;
                const subject=document.querySelector("#subject").value;
                const status=document.querySelector("#status").value;
                put(id,name,subject,status);
                inform.reset();
            });
});

const get=async ()=>{
const resp=await fetch(url,{
});
    const data=await resp.json();
    updateUI(data);
    
};

const post=async (name,subject,status)=>{
    const resp=await fetch(url,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({
             "name": name,
             "data":{
             "subject":subject,
             "status":status
             }
            })
    });
    get();
    
};
const del=async(id)=>{
    // Valid_id(id);
    const resp1=await fetch(url);
    const data1=await resp1.json();
    console.log(data1);
    const resp=await fetch(`http://localhost:3000/items/${data1[+id-1].id}`,{
        method:'DELETE',
    });
    get();
};
const put=async (id,name,subject,status)=>{
    const resp1=await fetch(url);
    const data1=await resp1.json();
    console.log(data1);
    const resp=await fetch(`http://localhost:3000/items/${data1[+id-1].id}`,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({
             "name": name,
             "data":{
             "subject":subject,
             "status":status
             }
            })
    });
    get();
    
};
get();
