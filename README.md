There is an example how to implement CRUD operations withing flask web application with api:
1. Create (Add Transaction)  
  Route: /add  
  Method: POST  
  Description: Accepts form data (date, amount), creates a new transaction, and adds it to the list.  
2. Read (List Transactions)  
  Route: /  
  Method: GET  
  Description: Displays a list of all transaction entries.  
3. Update (Edit Transaction)  
  Route: /edit/<int:transaction_id>  
  Method: POST  
  Description: Updates the details (date, amount) of a specific transaction.  
4. Delete (Remove Transaction)  
  Route: /delete/<int:transaction_id>  
  Method: GET or POST  
  Description: Deletes the specified transaction entry.  

&nbsp;&nbsp;&nbsp;&nbsp;The application has four different web pages. The first one displays all the recorded transactions. This page is called Transaction Records and displays all the transactions entries created in the system. This page also gives an option to Edit and Delete the available entries. The option of adding an entry is also available on this page. The second page is Add Transaction which is used when the user chooses to add the entry on the previous page. The user adds the Date and Amount values for the new entry. The third page is Edit Transaction which is user navigated to upon clicking the edit entry option. On this page also, the date and amount are accepted as entries; however, these entries are then reflected against the ID that was being edited. The fourth page is Search Transactions, where the user can filter transactions by amount. This allows the user to enter a minimum and maximum amount to display only the transactions that fall within the specified range.
![app_screenshot](images/CRUD.png)
