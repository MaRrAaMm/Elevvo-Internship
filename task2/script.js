const formEl = document.getElementById("contactForm");
const statusMsg= document.getElementById("formStatus");

const fieldsMap={
    fullName:{
        el:document.getElementById("fullName"),
        validate:(val)=>val.trim().length>0 || "Full name is required"
    },
    email:{
        el:document.getElementById("email"),
        validate:(val)=>{
            if(!val.trim()) return "Email is reqired";
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
           return regex.test(val) || "Enter a valid email address";
        }
    },
    subject:{
    el:document.getElementById("subject"),
    validate:(val)=>
      val.trim().length>=3 || "Subject must be at least 3 characters"
  },
  message:{
    el:document.getElementById("message"),
    validate:(val) =>
      val.trim().length >=10 || "Message must be at least 10 characters"
  }
};

function showError(inputEl, msg){
  const wrapper = inputEl.closest(".form-box");
  const errorEl =wrapper.querySelector(".error");
  errorEl.textContent =msg || "";
  inputEl.classList.toggle("error-border",Boolean(msg));
}

function clearStatus() {
  statusMsg.textContent = "";
}
function validateField(key){
  const { el,validate} = fieldsMap[key];
  const result =validate(el.value);
  const msg= result === true ? "":result;
  showError(el, msg);
  return result=== true;
}

Object.keys(fieldsMap).forEach((key) =>{
  fieldsMap[key].el.addEventListener("blur",() =>{
    validateField(key);
    clearStatus();
  });
  fieldsMap[key].el.addEventListener("input",() =>{
    if (fieldsMap[key].el.classList.contains("error-border")){
      validateField(key);
    }
  });
});

formEl.addEventListener("submit",(e) =>{
  e.preventDefault();
  clearStatus();
  const keys= Object.keys(fieldsMap);
  const results =keys.map((k) => validateField(k));
  const allValid= results.every(Boolean);
  if (!allValid){
    const firstInvalid = keys[results.indexOf(false)];
    fieldsMap[firstInvalid].el.focus();
    return;
  }
statusMsg.textContent = "Message sent successfully";
  formEl.reset();

keys.forEach((k)=>showError(fieldsMap[k].el,""));
});