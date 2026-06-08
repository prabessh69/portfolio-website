def check_age():
    # Ask the user for their age
    age = int(input('Enter your age: '))
    # Check if the user is a minor
    if age < 18:
        print('You are a minor')

# Call the function
check_age()