
<<<<<<< HEAD
=======


>>>>>>> 49c81a14e47b1104a00a950a093935e55e7aa2eb
from django.db import models
from products.models import Users


class Posts(models.Model):
<<<<<<< HEAD
    postUser = models.ForeignKey(Users, null=True, blank=True, on_delete=models.CASCADE)
=======
    postUser = models.ForeignKey(Users, null=True, blank=True, on_delete=models.DO_NOTHING)
>>>>>>> 49c81a14e47b1104a00a950a093935e55e7aa2eb
    post_picture = models.ImageField(upload_to='images/', blank=True, null=True)
    post_description = models.CharField(max_length=255)
    total_likes = models.IntegerField(null=True, blank=True, default=0)
    total_dislikes = models.IntegerField(null=True, blank=True, default=0)
    total_favorites = models.IntegerField(null=True, blank=True)
<<<<<<< HEAD
    datetimePublished = models.DateTimeField(auto_now_add=True)
    is_shown = models.BooleanField(default=True)
    

    
    def __str__(self):
        return self.postUser.username

class Comment(models.Model):
    post = models.ForeignKey(Posts, on_delete=models.CASCADE)
    user = models.ForeignKey(Users, on_delete=models.CASCADE)
    comment_text = models.TextField()
    datetimePublished = models.DateTimeField(auto_now=True)
    is_shown = models.BooleanField(default=True)


=======
    datetimePublished = models.DateTimeField(auto_now=True)
    is_shown = models.BooleanField(default=True)

    def __str__(self):
        return self.postUser.username
>>>>>>> 49c81a14e47b1104a00a950a093935e55e7aa2eb
