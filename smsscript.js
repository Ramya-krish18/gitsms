let editingRow = null;
let count = 1;
let editingAcademicRow = null;
function addStudent() 
{
    if (!validateStudent())
    {
        return; 
    }
    let name = document.getElementById("name").value;
    let id = document.getElementById("sid").value;
    let dob = document.getElementById("dob").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let genderElement = document.querySelector('input[name="gender"]:checked');
    let gender = genderElement ? genderElement.value : "";
    let table = document.getElementById("studentTable");
    if (editingRow == null)
    {
        let row = table.insertRow(-1);
        row.insertCell(0).innerHTML = table.rows.length - 1;
        row.insertCell(1).innerHTML = name;
        row.insertCell(2).innerHTML = id;
        row.insertCell(3).innerHTML = dob;
        row.insertCell(4).innerHTML = gender;
        row.insertCell(5).innerHTML = phone;
        row.insertCell(6).innerHTML = email;
        let dropdown = document.getElementById("asid");
        let option = document.createElement("option");
        option.value = id;
        option.text = id;
        option.dataset.name = name;
        dropdown.add(option);
        row.insertCell(7).innerHTML =
            `<button type="button" class="button" onclick="editRow(this)">Edit</button>
         <button type="button" class="button" onclick="deleteRow(this)">Delete</button>`;
    }
    else
    {
        editingRow.cells[1].innerHTML = name;
        editingRow.cells[2].innerHTML = id;
        editingRow.cells[3].innerHTML = dob;
        editingRow.cells[4].innerHTML = gender;
        editingRow.cells[5].innerHTML = phone;
        editingRow.cells[6].innerHTML = email;
        updateDropdownName(id, name);
        editingRow = null;
    }

    clearForm();
}
function validateStudent() 
{
    let valid = true;
    let name = document.getElementById("name").value.trim();
    let sid = document.getElementById("sid").value.trim();
    let dob = document.getElementById("dob").value;
    let phone = document.getElementById("phone").value.trim();
    let gender = document.querySelector('input[name="gender"]:checked');
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("idError").innerHTML = "";
    document.getElementById("dobError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";
    if (name === "") 
    {
        document.getElementById("nameError").innerHTML = " Name is required";
        valid = false;
    }
     if (sid === "") {
        document.getElementById("idError").innerHTML = " Student ID is required";
        valid = false;
    }
    if (dob === "") 
    {
        document.getElementById("dobError").innerHTML = " Date of Birth required";
        valid = false;
    }

    if (!gender) 
    {
        document.getElementById("genderError").innerHTML = " Select gender";
        valid = false;
    }

    if (phone === "") 
    {
        document.getElementById("phoneError").innerHTML = " Contact number required";
        valid = false;
    }
    if (!/^[0-9]{10}$/.test(phone)) 
    {
        phoneError.innerHTML = "Enter valid 10 digit number";
        return false;
    }

    return valid;

}
function validateAcademic() 
{
    let valid = true;
    document.getElementById("asidError").innerHTML = "";
    document.getElementById("mark1Error").innerHTML = "";
    document.getElementById("mark2Error").innerHTML = "";
    document.getElementById("mark3Error").innerHTML = "";
    document.getElementById("mark4Error").innerHTML = "";
    document.getElementById("mark5Error").innerHTML = "";
    let asid = document.getElementById("asid").value;
    let m1 = document.getElementById("mark1").value;
    let m2 = document.getElementById("mark2").value;
    let m3 = document.getElementById("mark3").value;
    let m4 = document.getElementById("mark4").value;
    let m5 = document.getElementById("mark5").value;
    if (asid == "") 
    {
        document.getElementById("asidError").innerHTML = "Student ID required";
        valid = false;
    }
    if (m1 == "") 
    {
        document.getElementById("mark1Error").innerHTML = "Enter mark1";
        valid = false;
    }
    if (m2 == "") 
    {
        document.getElementById("mark2Error").innerHTML = "Enter mark2";
        valid = false;
    }
    if (m3 == "") 
    {
        document.getElementById("mark3Error").innerHTML = "Enter mark3";
        valid = false;
    }
    if (m4 == "") 
    {
        document.getElementById("mark4Error").innerHTML = "Enter mark4";
        valid = false;
    }
    if (m5 == "") 
    {
        document.getElementById("mark5Error").innerHTML = "Enter mark5";
        valid = false;
    }
     return valid;
}

let aSno = 1;

function addAcademic()
{
    if (!validateAcademic()) 
    {
        return; 
    }
    let id = document.getElementById("asid").value;
    let table = document.getElementById("academicTable");
    let rows = table.getElementsByTagName("tr");
     if (editingAcademicRow === null) {
        for (let i = 1; i < rows.length; i++) {
            let existingId = rows[i].cells[2].innerText;
            if (existingId === id) 
            {
                alert("Academic record already exists for this Student ID");
                return;
            }
        }
    }
    let name = document.getElementById("aname").value;
    let m1 = Number(document.getElementById("mark1").value);
    let m2 = Number(document.getElementById("mark2").value);
    let m3 = Number(document.getElementById("mark3").value);
    let m4 = Number(document.getElementById("mark4").value);
    let m5 = Number(document.getElementById("mark5").value);
    let total = m1 + m2 + m3 + m4 + m5;
    let avg = total / 5;
    let row;


    if (editingRow != null) 
    {
        row = editingRow;

        row.cells[1].innerHTML = name;
        row.cells[2].innerHTML = id;
        row.cells[3].innerHTML = m1;
        row.cells[4].innerHTML = m2;
        row.cells[5].innerHTML = m3;
        row.cells[6].innerHTML = m4;
        row.cells[7].innerHTML = m5;
        row.cells[8].innerHTML = total;
        row.cells[9].innerHTML = avg.toFixed(2);
        editingRow = null;
    }
    else
    {
        row = table.insertRow();
        row.insertCell(0).innerHTML = aSno++;
        row.insertCell(1).innerHTML = name;
        row.insertCell(2).innerHTML = id;
        row.insertCell(3).innerHTML = m1;
        row.insertCell(4).innerHTML = m2;
        row.insertCell(5).innerHTML = m3;
        row.insertCell(6).innerHTML = m4;
        row.insertCell(7).innerHTML = m5;
        row.insertCell(8).innerHTML = total;
        row.insertCell(9).innerHTML = avg.toFixed(2);
        row.insertCell(10).innerHTML =
            `<button type="button" class="button" onclick="editAcademic(this)">Edit</button>
         <button type="button" class="button" onclick="deleteRow(this)">Delete</button>`;

    }

    clearAcademic();
}
function updateDropdownName(id, name) 
{

    let dropdown = document.getElementById("asid");

    for (let i = 0; i < dropdown.options.length; i++) 
    {

        if (dropdown.options[i].value == id) 
        {
            dropdown.options[i].dataset.name = name;
            break;
        }
    }
}

function editAcademic(btn) 
{

    editingRow = btn.parentNode.parentNode;
    document.getElementById("aname").value = editingRow.cells[1].innerHTML;
    document.getElementById("asid").value = editingRow.cells[2].innerHTML;
    editingAcademicRow = editingRow;
    document.getElementById("mark1").value = editingRow.cells[3].innerHTML;
    document.getElementById("mark2").value = editingRow.cells[4].innerHTML;
    document.getElementById("mark3").value = editingRow.cells[5].innerHTML;
    document.getElementById("mark4").value = editingRow.cells[6].innerHTML;
    document.getElementById("mark5").value = editingRow.cells[7].innerHTML;

}

function clearAcademic() 
{

    document.getElementById("aname").value = "";
    document.getElementById("asid").value = "";
    document.getElementById("mark1").value = "";
    document.getElementById("mark2").value = "";
    document.getElementById("mark3").value = "";
    document.getElementById("mark4").value = "";
    document.getElementById("mark5").value = "";

}

function deleteRow(btn) 
{
    let row = btn.parentNode.parentNode;
    row.remove();
    clearForm();
}


function editRow(btn) 
{

    let row = btn.parentNode.parentNode;
    document.getElementById("name").value = row.cells[1].innerHTML;
    document.getElementById("sid").value = row.cells[2].innerHTML;
    document.getElementById("dob").value = row.cells[3].innerHTML;
    document.getElementById("phone").value = row.cells[5].innerHTML;
    document.getElementById("email").value = row.cells[6].innerHTML;
    
    let gender = row.cells[4].innerHTML;  
    let genderRadios = document.getElementsByName("gender"); 

    for (let i = 0; i < genderRadios.length; i++)
    {
        if (genderRadios[i].value === gender) 
        {
            genderRadios[i].checked = true;
        }
    }

    editingRow = row;
}

function fillStudentName() 
{

    let dropdown = document.getElementById("asid");

    let selectedOption = dropdown.options[dropdown.selectedIndex];

    let name = selectedOption.dataset.name;

    document.getElementById("aname").value = name;
}

function clearForm() 
{
    document.getElementById("studentForm").reset();
}

function searchbyStudentIdOrName()
{

    let input = document.getElementById("search").value.toLowerCase();
    let table = document.getElementById("studentTable");
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) 
    {

        let name = tr[i].getElementsByTagName("td")[1];
        let id = tr[i].getElementsByTagName("td")[2];

        if (name || id)
        {
            let nameValue = name.textContent.toLowerCase();
            let idValue = id.textContent.toLowerCase();

            if (nameValue.includes(input) || idValue.includes(input)) 
            {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }

        }
    }
}


function searchbyAcademicIdOrName() 
{

    let input = document.getElementById("searchAcademic").value.toLowerCase();
    let table = document.getElementById("academicTable");
    let tr = table.getElementsByTagName("tr");
    for (let i = 1; i < tr.length; i++) 
    {

        let td = tr[i].getElementsByTagName("td");
        if (td.length > 0) 
        {

            let name = td[1].textContent.toLowerCase();
            let id = td[2].textContent.toLowerCase();

            if (name.includes(input) || id.includes(input))
            {
                tr[i].style.display = "";
            }
            else 
            {
                tr[i].style.display = "none";
            }
        }
    }
}

function showSection(section) 
{
    document.getElementById("studentSection").style.display = "none";
    document.getElementById("academicSection").style.display = "none";
    document.getElementById("searchSection").style.display = "none";
    if (section == "student") 
    {
        document.getElementById("studentSection").style.display = "block";
    }

    if (section == "academic") 
    {
        document.getElementById("academicSection").style.display = "block";
    }

    if (section == "search")
    {
        document.getElementById("searchSection").style.display = "block";
    }
}