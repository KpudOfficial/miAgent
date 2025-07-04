from django.urls import path
from .views import UserRegistrationView, UserProfileView, CustomerListView, CustomerDetailView
from rest_framework_simplejwt.views import TokenObtainPairView


urlpatterns = [
    path('signup/', UserRegistrationView.as_view(), name='user-signup'),
    path('login/', TokenObtainPairView.as_view(), name='user-login'),
    path('profile/', UserProfileView.as_view(), name='user-profile'),
    path('customers/', CustomerListView.as_view(), name='customer-list'),
    path('customers/<int:pk>/', CustomerDetailView.as_view(), name='customer-detail'),
]