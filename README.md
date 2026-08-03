# The farmer data problem 

This is a PGA Boiler Assessment for me as a Frontend Intern that has to do with calculating the total weight average weight highest weekly gain and include a flag system all with a function and with an already given array

## My Approach(soln)

The procedure i used goes thus

having gotten the array containing the cow's weight data i initialized the total weight value highest gain value and highest gain week value to 0

Then i set the default flag to on_track assuming there's no problem

Using the for loop i loop through the cow's weight data in the array and add each value to the total weight

After that i check if i is greater than 0 because there's no previous value to compare the first element with so the comparison starts from the second element

Then i start checking for the increase or decrease by subtracting the previous week's weight from the current week's weight because the highest gain is initialized to 0 the first positive gain becomes the highest gain and if another gain is greater than it then i update both the highest gain and the highest gain week

If the gain is less than 0 then there's a loss in weight compared to the previous week so i change the flag from on_track to check_needed

The average weight is gotten by dividing the total weight by the total number of values in the array

Finally i return all the values needed which are the total weight average weight highest gain highest gain week and the status flag

## Concepts Used

- Arrow Functions
- Arrays
- For Loop
- If Statements
- Variables
- Objects
- Return