let myLike = document.getElementById("myLike");

myLike.addEventListener("click", function() {
    myLike.style.color = "blue";
    alert("👍 You liked this post!");
    
});

myLike.addEventListener("mouseover", function() {
    myLike.style.color = "blue";
   myLike.style.cursor = "pointer";
});

let myComment = document.getElementById("myComment");
let comment = document.getElementById("comment");

myComment.addEventListener("click", function() {
    myComment.style.color = "green";
    comment.textContent = "💬 " + prompt("Write your comment:");
    alert("💬 You commented on this post!");
  
});

myComment.addEventListener("mouseover", function() {
    myComment.style.color = "green";
    myComment.style.cursor = "pointer";

});

let myShare = document.getElementById("myShare");
let share = document.getElementById("share");



myShare.addEventListener("mouseover", function() {
    myShare.style.color = "purple";
    myShare.style.cursor = "pointer";
    share.textContent = "plz dblclick";
});
myShare.addEventListener("dblclick", function() {
    myShare.style.color = "purple";
    alert("🔗 You shared this post!");
});

