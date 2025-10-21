# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.permissions import IsAuthenticated, AllowAny
# from django.contrib.auth import authenticate, login
# from rest_framework.authtoken.models import Token
# from django.shortcuts import render
# from .serializers import LoginSerializer, UserRegistrationSerializer, CustomerSerializer, TransactionSerializer
# from .models import Customer, User, Transaction
# import logging
# import pandas as pd
# import io

# # Create your views here.


# class LoginView(APIView):
#     permission_classes = [AllowAny]

#     def post(self,request):
#         serializer = LoginSerializer(data=request.data)
#         if serializer.is_valid():            
#             email = serializer.validated_data['email']
#             password = serializer.validated_data['password']
#             user = authenticate(request,username=email,password=password)
#             if user:
#                 login(request,user)
#                 token, created = Token.objects.get_or_create(user=user)
#                 return Response({'message':'Login SUccesful','token':token.key},status=status.HTTP_200_OK)
#             return Response({'error':'Invalid Credentials'},status=status.HTTP_401_UNAUTHORIZED)
#         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


# class RegisterView(APIView):
#     permission_classes = [AllowAny]

#     def post(self,request):
#         serializer = UserRegistrationSerializer(data=request.data)
#         if serializer.is_valid():
#             user = serializer.save()
#             token, created = Token.objects.get_or_create(user=user)
#             return Response({'message':'User Registered Succesfully','token':token.key},status=status.HTTP_201_CREATED)
#         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


# logger = logging.getLogger(__name__)

# class CustomerView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self,request,pk=None):
#         if pk:
#             try:
#                 customer = Customer.objects.get(id=pk, user=request.user)
#                 serializer = CustomerSerializer(customer)
#                 return Response(serializer.data)
#             except Customer.DoesNotExist:
#                 return Response({"error": "Customer not found or not authorized"}, status=status.HTTP_404_NOT_FOUND)
#         customers = request.user.customers.all()
#         serializer = CustomerSerializer(customers,many=True)
#         return Response(serializer.data)

#     def post(self,request):
#         data = request.data.copy()
#         # passcode = data.pop('passcode',None)
#         passcode = request.data.get('passcode')
#         if not passcode or str(passcode) != str(request.user.passcode):
#             return Response({'error':'Invalid Passcode'},status=status.HTTP_403_FORBIDDEN)
#         serializer = CustomerSerializer(data=request.data)
#         if serializer.is_valid():
#             serializer.save(user=request.user)
#             return Response(serializer.data,status=status.HTTP_201_CREATED)
#         print(serializer.errors)
#         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

#     def patch(self,request,pk):
#         # print(f"Header is {request.headers.get("Authorization") or None}")
#         try:
#             customer = Customer.objects.get(id=pk,user=request.user)
#         except Customer.DoesNotExist:
#             return Response({"error":"Customer not found or not authorized"},status=status.HTTP_404_NOT_FOUND)
#         data = request.data.copy()
#         # passcode = data.pop('passcode',None)
#         passcode = request.data.get('passcode')
#         if not passcode or str(passcode) != str(request.user.passcode):
#             return Response({"error":"Invalid Passcode"},status=status.HTTP_403_FORBIDDEN)
#         serializer = CustomerSerializer(customer,data=data,partial=True)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data)
#         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)


# class TransactionView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self,request,pk=None):
#         if pk:
#             try:
#                 transactions = Transaction.objects.filter(customer_id=pk,user=request.user)
#                 serializer = TransactionSerializer(transactions,many=True)
#                 return Response(serializer.data)
#             except Transaction.DoesNotExist:
#                 return Response({"error":"No transaction found for this customer"},status=status.HTTP_404_NOT_FOUND)
#         else:
#             transactions = Transaction.objects.filter(user=request.user)
#         serializer = TransactionSerializer(transactions,many=True)
#         return Response(serializer.data)

#     def post(self,request):
#         data = request.data.copy()
#         passcode = data.get('passcode')
#         logger.info(f'Received passcode: {passcode}, User passcode: {request.user.passcode}')
#         serializer = TransactionSerializer(data=data,context={'request':request})
#         if not passcode or str(passcode) != str(request.user.passcode):
#             return Response({"error":"Invalid Passcode"},status=status.HTTP_403_FORBIDDEN)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data,status=status.HTTP_201_CREATED)
#         logger.info(f'Serializer errors: {serializer.errors}')
#         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    
#     def patch(self,request,pk):
#         try:
#             transaction = Transaction.objects.get(id=pk,user=request.user)
#         except Transaction.DoesNotExist:
#             return Response({"error":"Transaction not found or not authorized"},status=status.HTTP_404_NOT_FOUND)
#         data = request.data.copy()
#         passcode = data.get('passcode')
#         if not passcode or str(passcode) != str(request.user.passcode):
#             return Response({"error":"Invalid passcode"},status=status.HTTP_403_FORBIDDEN)
#         serializer = TransactionSerializer(transaction,data=data,partial=True,context={'request':request})
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data)
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
# class InventoryMatchView(APIView):
#     permission_classes = [IsAuthenticated]
#     def post(self, request):
#         file = request.FILES.get('file')
#         match_field = request.data.get('match_field')  # 'pn' or 'an'
#         if not file or not match_field:
#             return Response({'error': 'File and match_field are required.'}, status=status.HTTP_400_BAD_REQUEST)
#         try:
#             df = pd.read_excel(file) if file.name.endswith('.xlsx') else pd.read_csv(file)
#         except Exception as e:
#             return Response({'error': f'Failed to parse file: {str(e)}'}, status=status.HTTP_400_BAD_REQUEST)
#         if match_field not in df.columns:
#             return Response({'error': f'Match field "{match_field}" not found in file.'}, status=status.HTTP_400_BAD_REQUEST)
#         match_values = df[match_field].dropna().astype(str).str.strip().unique().tolist()
#         customers = request.user.customers.all()
#         matched = []
#         unmatched = []
#         for customer in customers:
#             value = getattr(customer, match_field, '').strip()
#             if value in match_values:
#                 matched.append(customer.an)  # or customer.id
#             else:
#                 unmatched.append(customer.an)
#         return Response({
#             'matched': matched,
#             'unmatched': unmatched,
#             'total_customers': customers.count(),
#             'total_matched': len(matched),
#             'total_unmatched': len(unmatched),
#         }, status=status.HTTP_200_OK)












from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth import authenticate, login
from rest_framework.authtoken.models import Token
from django.shortcuts import render
from .serializers import LoginSerializer, UserRegistrationSerializer, CustomerSerializer, TransactionSerializer
from .models import Customer, User, Transaction
import logging
from openpyxl import load_workbook, Workbook
from django.http import HttpResponse
import io
# Create your views here.
class LoginView(APIView):
    permission_classes = [AllowAny]
    def post(self,request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():           
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']
            user = authenticate(request,username=email,password=password)
            if user:
                login(request,user)
                token, created = Token.objects.get_or_create(user=user)
                return Response({'message':'Login SUccesful','token':token.key},status=status.HTTP_200_OK)
            return Response({'error':'Invalid Credentials'},status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
class RegisterView(APIView):
    permission_classes = [AllowAny]
    def post(self,request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            token, created = Token.objects.get_or_create(user=user)
            return Response({'message':'User Registered Succesfully','token':token.key},status=status.HTTP_201_CREATED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
logger = logging.getLogger(__name__)
class CustomerView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request,pk=None):
        if pk:
            try:
                customer = Customer.objects.get(id=pk, user=request.user)
                serializer = CustomerSerializer(customer)
                return Response(serializer.data)
            except Customer.DoesNotExist:
                return Response({"error": "Customer not found or not authorized"}, status=status.HTTP_404_NOT_FOUND)
        customers = request.user.customers.all()
        serializer = CustomerSerializer(customers,many=True)
        return Response(serializer.data)
    def post(self,request):
        data = request.data.copy()
        # passcode = data.pop('passcode',None)
        passcode = request.data.get('passcode')
        if not passcode or str(passcode) != str(request.user.passcode):
            return Response({'error':'Invalid Passcode'},status=status.HTTP_403_FORBIDDEN)
        serializer = CustomerSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    def patch(self,request,pk):
        # print(f"Header is {request.headers.get("Authorization") or None}")
        try:
            customer = Customer.objects.get(id=pk,user=request.user)
        except Customer.DoesNotExist:
            return Response({"error":"Customer not found or not authorized"},status=status.HTTP_404_NOT_FOUND)
        data = request.data.copy()
        # passcode = data.pop('passcode',None)
        passcode = request.data.get('passcode')
        if not passcode or str(passcode) != str(request.user.passcode):
            return Response({"error":"Invalid Passcode"},status=status.HTTP_403_FORBIDDEN)
        serializer = CustomerSerializer(customer,data=data,partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
class InventoryView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request):
        """Upload Excel for inventory matching: flag matching customers as out of stock."""
        if 'file' not in request.FILES:
            return Response({"error": "No Excel file provided"}, status=status.HTTP_400_BAD_REQUEST)
       
        file = request.FILES['file']
        try:
            wb = load_workbook(file)
            ws = wb.active
            matched_count = 0
            notifications = []
            # Assume row 1 is headers; match on PN (col 0), AN (col 1)
            for row in ws.iter_rows(min_row=2, values_only=True):
                if len(row) < 2:
                    continue
                pn = str(row[0]).strip()
                an = str(row[1]).strip()
               
                try:
                    customer = Customer.objects.get(user=request.user, pn=pn, an=an)
                    if not customer.out_of_stock:
                        customer.out_of_stock = True
                        customer.save(update_fields=['out_of_stock'])
                        matched_count += 1
                        notifications.append({
                            'alias': customer.alias,
                            'pn': pn,
                            'an': an,
                            'message': f"{customer.alias} flagged out of stock"
                        })
                        logger.info(f"Inventory match: Flagged {customer.id} ({customer.alias})")
                except Customer.DoesNotExist:
                    continue
            if notifications:
                logger.info(f"Inventory upload: {matched_count} matches flagged")
                return Response({
                    'success': True,
                    'matched': matched_count,
                    'notifications': notifications
                }, status=status.HTTP_200_OK)
            return Response({'message': 'No matches found'}, status=status.HTTP_200_OK)
        except Exception as e:
            logger.error(f"Inventory upload error: {e}")
            return Response({"error": "Invalid file"}, status=status.HTTP_400_BAD_REQUEST)
    def get(self, request):
        """Download empty Excel template for inventory."""
        wb = Workbook()
        ws = wb.active
        ws.append(['PN', 'AN', 'Status'])  # Headers
        ws.append(['', '', ''])  # Empty row for example
        output = io.BytesIO()
        wb.save(output)
        output.seek(0)
        response = HttpResponse(
            output.read(),
            content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )
        response['Content-Disposition'] = 'attachment; filename=inventory_template.xlsx'
        return response
class TransactionView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request,pk=None):
        if pk:
            try:
                transactions = Transaction.objects.filter(customer_id=pk,user=request.user)
                serializer = TransactionSerializer(transactions,many=True)
                return Response(serializer.data)
            except Transaction.DoesNotExist:
                return Response({"error":"No transaction found for this customer"},status=status.HTTP_404_NOT_FOUND)
        else:
            transactions = Transaction.objects.filter(user=request.user)
        serializer = TransactionSerializer(transactions,many=True)
        return Response(serializer.data)
    def post(self,request):
        data = request.data.copy()
        passcode = data.get('passcode')
        logger.info(f'Received passcode: {passcode}, User passcode: {request.user.passcode}')
        serializer = TransactionSerializer(data=data,context={'request':request})
        if not passcode or str(passcode) != str(request.user.passcode):
            return Response({"error":"Invalid Passcode"},status=status.HTTP_403_FORBIDDEN)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        logger.info(f'Serializer errors: {serializer.errors}')
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
   
    def patch(self,request,pk):
        try:
            transaction = Transaction.objects.get(id=pk,user=request.user)
        except Transaction.DoesNotExist:
            return Response({"error":"Transaction not found or not authorized"},status=status.HTTP_404_NOT_FOUND)
        data = request.data.copy()
        passcode = data.get('passcode')
        if not passcode or str(passcode) != str(request.user.passcode):
            return Response({"error":"Invalid passcode"},status=status.HTTP_403_FORBIDDEN)
        serializer = TransactionSerializer(transaction,data=data,partial=True,context={'request':request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)