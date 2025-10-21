# from django.urls import path
# from .views import LoginView, RegisterView, CustomerView, TransactionView, InventoryMatchView

# urlpatterns = [
#     path("login/", LoginView.as_view(), name="login"),
#     path("register/", RegisterView.as_view(), name="register"),
#     path("customers/", CustomerView.as_view(), name="customer-list"),
#     path("customers/<int:pk>/", CustomerView.as_view(), name="customer-detail"),
#     path("transactions/", TransactionView.as_view(), name="transaction-list"),
#     path("transactions/<int:pk>/", TransactionView.as_view(), name="transactions-detail"),
#     path("customers/<int:pk>/transactions/", TransactionView.as_view(), name="customer-transactions"),
#     # path("inventory/match/", InventoryMatchView.as_view(), name="inventory-match"),
# ]
 


from django.urls import path
from .views import LoginView, RegisterView, CustomerView, TransactionView, InventoryView
urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("register/", RegisterView.as_view(), name="register"),
    path("customers/", CustomerView.as_view(), name="customer-list"),
    path("customers/<int:pk>/", CustomerView.as_view(), name="customer-detail"),
    path("customers/inventory/upload/", InventoryView.as_view(), name="inventory-upload"),
    path("customers/inventory/template/", InventoryView.as_view(), name="inventory-template"),
    path("transactions/", TransactionView.as_view(), name="transaction-list"),
    path("transactions/<int:pk>/", TransactionView.as_view(), name="transactions-detail"),
    path("customers/<int:pk>/transactions/", TransactionView.as_view(), name="customer-transactions"),
]