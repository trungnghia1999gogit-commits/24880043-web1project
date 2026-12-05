const SUPABASE_URL = "https://rdeurjitusuxdgwyjioz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_0I1AnTGwMe50EP9rgIBQ9w_kIhhfqF6";

const { createClient } = supabase;
const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function renderView(templateId, viewId, data) {
  let source = document.querySelector(`#${templateId}`).innerHTML;
  let template = Handlebars.compile(source);
  document.querySelector(`#${viewId}`).innerHTML = template({ data });
}

async function handleLogoutButton() {
  document.querySelectorAll(".logout-btn").forEach((btn) => {
    btn.onclick = async () => {
      try {
        await supabaseLogout();

        //ghi chú: phần này để xử lý sau khi đăng xuất thì xoá id user trong modal, để xử lý không được comment khi không đăng nhập (nếu đăng nhập xong thoát khi xử lý chỗ này thì vẫn còn id user)
        const name = document.querySelector("#crud-modal #name");
        const id = document.querySelector("#crud-modal #id");
        const message = document.querySelector("#crud-modal #message");
        name.value = "";
        id.value = "";
        message.innerText = "";
        //
      } catch (error) {
        alert(`Logout Error: ${error.message}`);
      }
    };
  });
}

async function handleUpdateProfile(e) {
  e.preventDefault();

  const name = document.querySelector("#crud-modal #name").value;
  const id = document.querySelector("#crud-modal #id").value;
  const message = document.querySelector("#crud-modal #message");
  try {
    await updateUserProfile(id, name);
    message.innerText = "";
    document.querySelector("#crud-modal #close-btn").click();
  } catch (error) {
    console.error("Update User Error:", error);
    message.innerText = error.message;
  }
}

(async function initPage() {
  handleLogoutButton();
})();
