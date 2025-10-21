# from rest_framework import serializers
# from django.contrib.auth import get_user_model
# from .models import Customer, Transaction
# from decimal import Decimal
# import logging

# logger = logging.getLogger(__name__)

# User = get_user_model()

# class LoginSerializer(serializers.Serializer):
#     email = serializers.EmailField(required=True)
#     password = serializers.CharField(required=True)

# class UserRegistrationSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = User
#         fields = ['name', 'email', 'password', 'passcode']
#         extra_kwargs = {
#             'password': {'write_only': True, 'required': True},
#             'passcode': {'write_only': True, 'required': True},
#         }

#     def create(self, validated_data):
#         user = User.objects.create_user(
#             email=validated_data['email'],
#             username=validated_data['email'],
#             password=validated_data['password'],
#             name=validated_data['name'],
#             passcode=validated_data['passcode'],
#         )
#         return user

# class CustomerSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Customer
#         fields = ['id', 'name', 'alias', 'pn', 'an', 'photo', 'location_name', 'latitude', 'longitude', 'location_photo', 'created_at', 'outstanding_balance']
#         read_only_fields = ['id', 'created_at', 'outstanding_balance']

#     def validate(self, data):
#         if not data.get('name'):
#             raise serializers.ValidationError("Name required.")
#         elif not data.get('pn'):
#             raise serializers.ValidationError("PN required.")
#         elif not data.get('an'):
#             raise serializers.ValidationError("AN required.")
#         elif not data.get('location_name'):
#             raise serializers.ValidationError("Location required.")
#         elif not data.get('latitude'):
#             raise serializers.ValidationError("Latitude required.")
#         elif not data.get('longitude'):
#             raise serializers.ValidationError("Longitude required.")
#         return data

# class TransactionSerializer(serializers.ModelSerializer):
#     passcode = serializers.CharField(write_only=True, required=True)

#     class Meta:
#         model = Transaction
#         fields = ['id', 'user', 'customer', 'amount', 'type', 'note', 'currency', 'created_at', 'passcode']
#         read_only_fields = ['id', 'user', 'created_at']

#     def validate(self, data):
#         if not data.get('amount') or data.get('amount') <= 0:
#             raise serializers.ValidationError("Amount must be a positive value")
#         if not data.get('type'):
#             raise serializers.ValidationError('Transaction type is required')
#         if not data.get('customer'):
#             raise serializers.ValidationError('Customer is required')
#         if not data.get('passcode'):
#             raise serializers.ValidationError("Passcode is required")
#         request = self.context.get('request')
#         if request and request.user.is_authenticated:
#             if str(data.get('passcode')) != str(request.user.passcode):
#                 raise serializers.ValidationError("Invalid Passcode")
#         return data

#     def create(self, validated_data):
#         validated_data.pop('passcode')
#         request = self.context.get('request')
#         if not request or not request.user.is_authenticated:
#             raise serializers.ValidationError("Authentication required to create a transaction")
        
#         # Start atomic transaction
#         from django.db import transaction
#         with transaction.atomic():
#             validated_data['user'] = request.user
#             transaction_instance = Transaction.objects.create(**validated_data)
            
#             # Fetch customer within transaction
#             customer = transaction_instance.customer
#             initial_balance = customer.outstanding_balance
#             logger.info(f"Starting balance for customer {customer.id}: {initial_balance}")
            
#             # Convert amount to Decimal for precise arithmetic
#             amount = Decimal(str(transaction_instance.amount))
#             transaction_type = transaction_instance.type.strip().lower()  # Normalize type
            
#             if transaction_type in ['float_out', 'cash_out']:
#                 customer.outstanding_balance += amount
#                 logger.info(f"Increasing balance by {amount} for {customer.id}")
#             elif transaction_type in ['float_return', 'cash_return']:
#                 customer.outstanding_balance -= amount
#                 logger.info(f"Decreasing balance by {amount} for {customer.id}")
#                 if customer.outstanding_balance < Decimal('0.00'):
#                     customer.outstanding_balance = Decimal('0.00')
#                     logger.info(f"Balance for {customer.id} capped at 0.00")
            
#             # Save only the outstanding_balance field
#             customer.save(update_fields=['outstanding_balance'])
#             logger.info(f"Updated balance for {customer.id}: {customer.outstanding_balance}")
            
#             # Refresh to ensure consistency (optional but safe)
#             customer.refresh_from_db()
#             logger.info(f"Verified balance after refresh: {customer.outstanding_balance}")
        
#         return transaction_instance

#     def update(self, instance, validated_data):
#         validated_data.pop('passcode', None)
#         instance.amount = validated_data.get('amount', instance.amount)
#         instance.type = validated_data.get('type', instance.type)
#         instance.note = validated_data.get('note', instance.note)
#         instance.currency = validated_data.get('currency', instance.currency)
#         instance.save()
#         return instance



from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Customer, Transaction
from decimal import Decimal
import logging
logger = logging.getLogger(__name__)
User = get_user_model()
class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
    password = serializers.CharField(required=True)
class UserRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['name', 'email', 'password', 'passcode']
        extra_kwargs = {
            'password': {'write_only': True, 'required': True},
            'passcode': {'write_only': True, 'required': True},
        }
    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data['email'],
            username=validated_data['email'],
            password=validated_data['password'],
            name=validated_data['name'],
            passcode=validated_data['passcode'],
        )
        return user
class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ['id', 'name', 'alias', 'pn', 'an', 'photo', 'location_name', 'latitude', 'longitude', 'location_photo', 'created_at', 'outstanding_balance', 'out_of_stock']
        read_only_fields = ['id', 'created_at', 'outstanding_balance', 'out_of_stock']
    def validate(self, data):
        if not data.get('name'):
            raise serializers.ValidationError("Name required.")
        elif not data.get('pn'):
            raise serializers.ValidationError("PN required.")
        elif not data.get('an'):
            raise serializers.ValidationError("AN required.")
        elif not data.get('location_name'):
            raise serializers.ValidationError("Location required.")
        elif not data.get('latitude'):
            raise serializers.ValidationError("Latitude required.")
        elif not data.get('longitude'):
            raise serializers.ValidationError("Longitude required.")
        return data
class TransactionSerializer(serializers.ModelSerializer):
    passcode = serializers.CharField(write_only=True, required=True)
    class Meta:
        model = Transaction
        fields = ['id', 'user', 'customer', 'amount', 'type', 'note', 'currency', 'created_at', 'passcode']
        read_only_fields = ['id', 'user', 'created_at']
    def validate(self, data):
        if not data.get('amount') or data.get('amount') <= 0:
            raise serializers.ValidationError("Amount must be a positive value")
        if not data.get('type'):
            raise serializers.ValidationError('Transaction type is required')
        if not data.get('customer'):
            raise serializers.ValidationError('Customer is required')
        if not data.get('passcode'):
            raise serializers.ValidationError("Passcode is required")
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            if str(data.get('passcode')) != str(request.user.passcode):
                raise serializers.ValidationError("Invalid Passcode")
        return data
    def create(self, validated_data):
        validated_data.pop('passcode')
        request = self.context.get('request')
        if not request or not request.user.is_authenticated:
            raise serializers.ValidationError("Authentication required to create a transaction")
       
        # Start atomic transaction
        from django.db import transaction
        with transaction.atomic():
            validated_data['user'] = request.user
            transaction_instance = Transaction.objects.create(**validated_data)
           
            # Fetch customer within transaction
            customer = transaction_instance.customer
            initial_balance = customer.outstanding_balance
            logger.info(f"Starting balance for customer {customer.id}: {initial_balance}")
           
            # Convert amount to Decimal for precise arithmetic
            amount = Decimal(str(transaction_instance.amount))
            transaction_type = transaction_instance.type.strip().lower()  # Normalize type
           
            if transaction_type in ['float_out', 'cash_out']:
                customer.outstanding_balance += amount
                logger.info(f"Increasing balance by {amount} for {customer.id}")
            elif transaction_type in ['float_return', 'cash_return']:
                customer.outstanding_balance -= amount
                logger.info(f"Decreasing balance by {amount} for {customer.id}")
                if customer.outstanding_balance < Decimal('0.00'):
                    customer.outstanding_balance = Decimal('0.00')
                    logger.info(f"Balance for {customer.id} capped at 0.00")
           
            # Save only the outstanding_balance field
            customer.save(update_fields=['outstanding_balance'])
            logger.info(f"Updated balance for {customer.id}: {customer.outstanding_balance}")
           
            # Refresh to ensure consistency (optional but safe)
            customer.refresh_from_db()
            logger.info(f"Verified balance after refresh: {customer.outstanding_balance}")
       
        return transaction_instance
    def update(self, instance, validated_data):
        validated_data.pop('passcode', None)
        instance.amount = validated_data.get('amount', instance.amount)
        instance.type = validated_data.get('type', instance.type)
        instance.note = validated_data.get('note', instance.note)
        instance.currency = validated_data.get('currency', instance.currency)
        instance.save()
        return instance