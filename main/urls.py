from django.urls import path
from . import views
from django.conf import settings
from django.conf.urls.static import static

app_name = 'main'


<<<<<<< HEAD


=======
>>>>>>> 49c81a14e47b1104a00a950a093935e55e7aa2eb
urlpatterns = [
    path('profile/', views.profile, name='profile'),
    path('home/', views.home, name='home'),
    # path('', views.test, name='test'),
    path('', views.landing, name='landing'),
    path('search/<str:search>', views.search_body, name="search_body"),
    path('add_post/<str:param>', views.add_post, name="add_post"),
    path('update_post/<int:id>', views.update_post, name="update_post"),
    path('visibility_post/<int:id>', views.visibility_post, name="visibility_post"),
    path('update_like/<int:post_id>/', views.update_like, name='update_like'),
    path('update_dislike/<int:post_id>/', views.update_dislike, name='update_dislike'),
<<<<<<< HEAD
     path('api/comments/<int:post_id>/', views.add_comment, name='add_comment'),
]

	
=======
]
>>>>>>> 49c81a14e47b1104a00a950a093935e55e7aa2eb
