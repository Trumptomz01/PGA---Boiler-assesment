const cow_weights = [210, 215, 214, 220, 218, 225, 224, 230, 229, 235];

const cowData = (cow_weights) =>{
   let total_weight = 0; 
   let highest_gain = 0;
   let highest_gain_week = 0;
   let flag = "on_tracK";
   
   for (let i = 0; i < cow_weights.length; i++) {
      total_weight += cow_weights[i];
      
      if (i > 0) {
         const gain = cow_weights[i] - cow_weights[i - 1];

         if (gain > highest_gain) {
            highest_gain = gain;
            highest_gain_week = i + 1;
         }

         if (gain < 0){
            flag = "check_needed";
         }
      }

   };
   
   average_weigth = total_weight/ cow_weights.length

   return{
      total_weight,
      average_weigth,
      highest_gain_week,
      flag

   };
};
// const show = cowData(cow_weights);
// console.log(show)