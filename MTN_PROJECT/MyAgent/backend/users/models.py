# from django.db import models
# from django.contrib.auth.models import AbstractUser

# class User(AbstractUser):
#     name = models.CharField(max_length=100, blank=False, null=False)
#     email = models.EmailField(unique=True, max_length=100, blank=False, null=False)
#     passcode = models.CharField(max_length=6, blank=False, null=False)
#     USERNAME_FIELD = 'email'
#     REQUIRED_FIELDS = ['name', 'username']

#     def __str__(self):
#         return self.name

#     def get_username(self):
#         return self.email

# class Customer(models.Model):
#     user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='customers')
#     name = models.CharField(max_length=100, blank=False)
#     alias = models.CharField(max_length=100, blank=False)
#     pn = models.CharField(max_length=15, verbose_name='Personal Number', blank=False)
#     an = models.CharField(max_length=15, verbose_name='Agent Number', blank=False, unique=True)
#     photo = models.ImageField(upload_to='customer_photos/', blank=True, null=True)
#     location_name = models.CharField(max_length=100, blank=False)
#     latitude = models.DecimalField(max_digits=9, decimal_places=6, blank=False, null=False)
#     longitude = models.DecimalField(max_digits=9, decimal_places=6, blank=False, null=False)
#     location_photo = models.ImageField(upload_to='location_photos/', blank=True, null=True)
#     created_at = models.DateTimeField(auto_now_add=True)
#     outstanding_balance = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)

#     def __str__(self):
#         return f'{self.name or self.alias} (AN:{self.an})'

# class Transaction(models.Model):
#     TYPE_CHOICES = [
#         ('float_out', 'Float Out'),
#         ('cash_out', 'Cash Out'),
#         ('float_return', 'Float Return'),
#         ('cash_return', 'Cash Return'),
#     ]

#     user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transactions')
#     customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='transactions')
#     amount = models.DecimalField(max_digits=12, decimal_places=2, blank=False)
#     type = models.CharField(max_length=20, choices=TYPE_CHOICES, blank=False)
#     note = models.TextField(blank=True, null=True)
#     currency = models.CharField(max_length=10, default='FCFA', blank=False)
#     created_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f'{self.type} for {self.customer.name} - {self.amount}{self.currency}'

# class UserSettings(models.Model):
#     user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='settings')
#     reminder_interval = models.PositiveIntegerField(default=3, help_text="Reminder interval in hours")
#     notify_via_sms = models.BooleanField(default=False, help_text="Send reminders via SMS to customer's PN")
#     notify_via_email = models.BooleanField(default=True, help_text="Send reminders via email to user's email")

#     def __str__(self):
#         return f'Settings for {self.user.name}'









from django.db import models
from django.contrib.auth.models import AbstractUser
class User(AbstractUser):
    name = models.CharField(max_length=100, blank=False, null=False)
    email = models.EmailField(unique=True, max_length=100, blank=False, null=False)
    passcode = models.CharField(max_length=6, blank=False, null=False)
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['name', 'username']
    def __str__(self):
        return self.name
    def get_username(self):
        return self.email
class Customer(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='customers')
    name = models.CharField(max_length=100, blank=False)
    alias = models.CharField(max_length=100, blank=False)
    pn = models.CharField(max_length=15, verbose_name='Personal Number', blank=False)
    an = models.CharField(max_length=15, verbose_name='Agent Number', blank=False, unique=True)
    photo = models.ImageField(upload_to='customer_photos/', blank=True, null=True)
    location_name = models.CharField(max_length=100, blank=False)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, blank=False, null=False)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, blank=False, null=False)
    location_photo = models.ImageField(upload_to='location_photos/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    outstanding_balance = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    out_of_stock = models.BooleanField(default=False, help_text="Flagged as out of stock via inventory matching")
    def __str__(self):
        return f'{self.name or self.alias} (AN:{self.an})'
class Transaction(models.Model):
    TYPE_CHOICES = [
        ('float_out', 'Float Out'),
        ('cash_out', 'Cash Out'),
        ('float_return', 'Float Return'),
        ('cash_return', 'Cash Return'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transactions')
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='transactions')
    amount = models.DecimalField(max_digits=12, decimal_places=2, blank=False)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, blank=False)
    note = models.TextField(blank=True, null=True)
    currency = models.CharField(max_length=10, default='FCFA', blank=False)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return f'{self.type} for {self.customer.name} - {self.amount}{self.currency}'
class UserSettings(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='settings')
    reminder_interval = models.PositiveIntegerField(default=3, help_text="Reminder interval in hours")
    notify_via_sms = models.BooleanField(default=False, help_text="Send reminders via SMS to customer's PN")
    notify_via_email = models.BooleanField(default=True, help_text="Send reminders via email to user's email")
    def __str__(self):
        return f'Settings for {self.user.name}'