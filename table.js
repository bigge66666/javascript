function addRow(){
    var table=document.getElementById('table');
    //获取插入的位置 是在哪一行
    var length = table.rows.length;
    //插入行节点
    var newRow=table.insertRow(length);
    //插入列节点对象
    var nameCol = newRow.insertCell(0);
    var phoneCol = newRow.insertCell(1);
    var actionCol = newRow.insertCell(2);
    
    console.log(newRow);
    nameCol.innerHTML = '未命名';
    phoneCol.innerHTML = '无联系方式';
    actionCol.innerHTML = ' <button onclick="editRow(this)">编辑</button> <button onclick="deleterow(this)">删除</button>';
}

function deleterow(button){
    /*两个父节点：td->tr 。再删除tr达到删除此行的效果 */
    var row=button.parentNode.parentNode;
    row.parentNode.removeChild(row);
    
}

function editRow(button){
    var row=button.parentNode.parentNode;
    var name=row.cells[0];
    var phone=row.cells[1];

    var inputName=prompt("请输入名字:");
    var inputPhone=prompt("请输入联系方式:");
    
    if(inputName==''||inputPhone==''){
        alert("输入错误");
    }else{
        name.innerHTML = inputName;
        phone.innerHTML = inputPhone;
    }

}