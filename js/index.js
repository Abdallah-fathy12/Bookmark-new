var bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

displayBookmark();

function addBookmark(){
    var siteName = document.getElementById("siteName").value.trim();
    var siteURL = document.getElementById("siteURL").value.trim();


    if(!siteName || !siteURL){
        alert(" Enter siteName and siteURL,please");
        return;
    }

    if(!/^https?:\/\//.test(siteURL)){
        alert(" the URL must start with http:// OR https://");
        return;
    }

    var domain = new URL(siteURL).hostname.toLowerCase();
    if(!domain.includes(siteName.toLowerCase())) {
        alert("the siteName is not valiade");
        return;
    }

    var newBookmark = {
        name:siteName,
        url:siteURL,
    };

    bookmarks.push(newBookmark);
    saveToLocalStorage();
    displayBookmark();
    clearInputs();
}

function displayBookmark(){
    var bookmarkList = document.getElementById("bookmarkList");
    bookmarkList.innerHTML = "";

    var index = 1;
    for(var bookmark of bookmarks){
        var row = `
            <tr>
            <td>${index}<td/>
            <td>${bookmark.name}<td/>
            <td><a href="${bookmark.url}" target="blank">Visit<a/><td/>
            <td><button onclick="deleteBookmark(${index - 1})">Delete<td/>
            <tr/>
        `;
        bookmarkList.innerHTML += row;
        index++;
    }
    }

    function deleteBookmark(i){
            bookmarks.splice(i , 1);
            saveToLocalStorage();
            displayBookmark();
    }

    function clearInputs(){
        document.getElementById("siteName").value = "";
        document.getElementById("siteURL").value = "";
    }

    function saveToLocalStorage(){
        localStorage.setItem("bookmarks",JSON.stringify(bookmarks));
    }

