$(document).ready(function () {
    $('#addtask').click(function () {
       var task= $('#taskinput').val()
       if (task){
        $('#tasklist').append('<li><span class="tasktext">'+task+'</span><span class="edit">Edit</span><span class="removebtn" style="color:red">Remove</span></li>')
        $('#taskinput').val('');
       }
    })
    $('#taskinput').focus(function(){
       $(this).css('background-color', 'yellow');
    })
    $('#taskinput').blur(function(){
       $(this).css('background-color', 'white');
    })
    $('#tasklist').on('click', '.tasktext',function(){
       $(this).addClass('highlight');
    })
    $('#tasklist').on('click','.removebtn',function(){
        $(this).parent().remove()
    })
    $('#tasklist').on('click', '.edit', function(){
       var $tasktext= $(this).siblings('.tasktext')
       var currenttext=$tasktext.text()
      var newtext= prompt('Edit task', currenttext);
       if (newtext){
        $tasktext.text(newtext);
       }
    })
    $('#tasklist').on('mouseenter','.hi nitasktext', function(){
        $(this).css('cursor','pointer')
    })

})