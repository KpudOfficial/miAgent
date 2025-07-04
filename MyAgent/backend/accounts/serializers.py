from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from .models import Customer

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username','email','password','password_confirm']
        extra_kwargs = {
            'email': {'required': True, 'allow_blank': False}
        }

    def validate_username(self, value):
        if not value.isalnum():
            raise serializers.ValidationError("Username must contain only alphanumeric characters.")
        return value

    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError({"password":"Passwords must match"})
        if User.objects.filter(email=data['email']).exists():
              raise serializers.ValidationError({"email": "A user with that email already exists."})
        try:
            validate_password(data['password'], self.instance)
        except serializers.ValidationError as e:
            raise serializers.ValidationError({"password": e.messages})
        return data
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user
    
class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ['id', 'personal_number', 'business_number', 'email', 'location_name', 'latitude', 'longitude', 'created_at']
        read_only_fields = ['agent', 'created_at']
    def validate_personal_number(self, value):
        if not value:
            raise serializers.ValidationError("Personal number is required.")
        if not value.startswith('+') or not value[1:].isdigit() or len(value) < 11 or len(value) > 16:
            raise serializers.ValidationError("Personal number must start with '+' followed by 10-15 digits.")
        return value
    def validate_business_number(self, value):
        if not value:
            raise serializers.ValidationError("Business number is required.")
        if not value.startswith('+') or not value[1:].isdigit() or len(value) < 11 or len(value) > 16:
            raise serializers.ValidationError("Business number must start with '+' followed by 10-15 digits.")
        return value
    def validate_location_name(self, value):
        if not value:
            raise serializers.ValidationError("Location name is required.")
        return value
    def validate(self, data):
        if data.get('latitude') == 0 and data.get('longitude') == 0:
            raise serializers.ValidationError({"coordinates": "Valid coordinates are required."})
        return data