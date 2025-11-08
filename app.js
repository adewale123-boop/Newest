
async function signup(){
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const user = await auth.createUserWithEmailAndPassword(email, password);
  await db.collection("users").doc(user.user.uid).set({
    balance: 0,
    activePlan: null
  });
  window.location="dashboard.html";
}

async function login(){
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  await auth.signInWithEmailAndPassword(email, password);
  window.location="dashboard.html";
}

auth.onAuthStateChanged(async (user)=>{
  if(user && document.getElementById("balance")){
    const doc = await db.collection("users").doc(user.uid).get();
    if(doc.exists) document.getElementById("balance").innerText = doc.data().balance;
  }
});

async function buy(name, price, daily){
  const user = auth.currentUser;
  if(!user) return;
  const ref = db.collection("users").doc(user.uid);
  await db.runTransaction(async (t)=>{
    const snap = await t.get(ref);
    const bal = snap.data().balance;
    if(bal >= price){
      t.update(ref,{
        balance: bal - price,
        activePlan: {name, price, daily}
      });
      alert("Plan Activated!");
    } else alert("Insufficient Balance");
  });
}
