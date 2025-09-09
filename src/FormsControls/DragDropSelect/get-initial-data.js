/*!
 * 
 * 
 * Date: 2023-10-12T17:08Z
 * Copyright (c) <2023> <GTS Teclecom Service Private Limited>
 * Author : Ravi Jangra
 */

import { APIGET } from '../../services/APIServices';

async function fetch(context, critieria, value) {
  try {
    const APIRES = await APIGET(context + '/' + critieria);
    if (APIRES.data) {
      const initial = APIRES.data.map((item) => item[value]);
      return initial;
    } else {
      return null;
    }
  } catch (err) {
    console.error(err);
    return null;
  }
}

// export default async function getInitialData(props,handleChange) {
//   const { field_value } = props;
//   let valuesToSkip=[]
//   let apiValueDis=[]
//   let firstColumnItems=[]
//   let secondColumnItems=[]
//   const { field_option_src_critieria, field_option_value, field_option_label, field_option_src_context,field_option_src_intcritieria,field_option_src_intcontext, field_option_intvalue } = props.field_option_src;
//   // let field_value=1000;
//   // //console.log(field_option_src_intcritieria)
//   let list=[]

//   try {
//       const APIRES = await APIGET(field_option_src_context + '/' + field_option_src_critieria);
//       if(field_option_src_intcritieria){
//       const Data = await APIGET(field_option_src_intcontext + '/' + field_option_src_intcritieria);
//       if(Data.data){
//         // valuesToSkip = Data.data.map((item)=>item[field_option_intvalue]);
//         // handleChange({},{},[])
//         const dataList = Data.data.map((item)=>item[field_option_intvalue]);
//         //console.log(dataList)
//         if(dataList&&dataList.length>0){
//           apiValueDis=[...dataList]
//           valuesToSkip=[...dataList]
//         }else{
//           apiValueDis=[]
//           valuesToSkip=[]
//         }
//       }
//     }
//       if (APIRES.data) {
//         const apiCol = APIRES.data.map((item, index) => (
//           {
//           id: `${index}`,
//           value:item[field_option_value],
//           text: item[field_option_label],
//           disabled:false
//         }));

//         // if (typeof field_value === 'string' && field_value) {
//         //  valuesToSkip = field_value.split(', ').map(Number);
//         // }else if (typeof field_value === 'number' && field_value) {
//         //   valuesToSkip.push(field_value)
//         // }
//         //console.log(valuesToSkip)
//         if (field_value&& field_value.length>0) {
//         field_value.map(item =>{
//           valuesToSkip.push(item.value)
//         })
//         }

//         //console.log(field_value)
//         //console.log(valuesToSkip)
//         // alert('2')

//         if (valuesToSkip.length > 0) {
//           firstColumnItems = apiCol.filter(item => {
//             const itemValue = parseInt(item.value);
//             return !valuesToSkip.includes(itemValue);
//           });

//           secondColumnItems = apiCol
//             .filter(item => {
//               const itemValue = parseInt(item.value);
//               return valuesToSkip.includes(itemValue);
//             })
//             .map(item => {
//               if (apiValueDis.includes(item.value)) {
//                 item.disabled = true;
//               }
//               return item;
//             })
//             .sort((a, b) => (a.disabled === b.disabled ? 0 : a.disabled ? -1 : 1));
//         }


//         const initial = {
//           columns: {
//             "column-0": {
//               id: "column-0",
//               title: "First column",
//               items: valuesToSkip.length>0?firstColumnItems:apiCol,
//             },
//             "column-1": {
//               id: "column-1",
//               title: "Second column",
//               items: secondColumnItems.length>0?secondColumnItems:[],
//             }
//           },
//           columnOrder: ["column-0", "column-1"]
//         };
//         //console.log(initial)   
//         return initial;
//       } else {

//         return null;
//       }
//   } catch (err) {
//     console.error(err);
//     return null;
//   }
// }

// let masterData = {};

export default async function getInitialData(props,masterData) {
  const { field_value } = props;
  let valuesToSkip = [];
  let apiValueDis = [];
  let firstColumnItems = [];
  let secondColumnItems = [];
  const { field_option_src_critieria, field_option_value, field_option_label, field_option_src_context, field_option_src_intcritieria, field_option_src_intcontext, field_option_intvalue } = props.field_option_src;

  try {
    
     const cachedApiResponse = await APIGET(field_option_src_context + '/' + field_option_src_critieria);
    

    if (field_option_src_intcritieria) {

        const Data = await APIGET(field_option_src_intcontext + '/' + field_option_src_intcritieria);
       const cachedIntApiResponse = Data.data || [];
       
      const dataList = cachedIntApiResponse.map((item) => item[field_option_intvalue]);
      if (dataList && dataList.length > 0) {
        apiValueDis = [...dataList];
        valuesToSkip = [...dataList];
      } else {
        apiValueDis = [];
        valuesToSkip = [];
      }
    }
  
    function margValue(items,valueData) {
      if (typeof valueData === 'string') {
       return items[valueData]

      } else if (Array.isArray(valueData)) {
        let value = "";
        for (const item of valueData) {
          if (item.column) {
            value += items[item.column];
          } else if (item.string) {
            value += item.string;
          }
        }
        return value
      } else {
        // It's neither a string nor an array.
         
      }
    } 
    if (cachedApiResponse.data) {
      const apiCol = cachedApiResponse.data.map((item, index) => (
        {
          id: `${index}`,
          value: margValue(item,field_option_value),
          text: margValue(item,field_option_label),
          disabled: false
        }));

        const sortedApiCol = apiCol.slice().sort((a, b) => {
          const textA = a.text.toLowerCase();
          const textB = b.text.toLowerCase();
          if (textA < textB) {
            return -1;
          }
          if (textA > textB) {
            return 1;
          }
          return 0;
        });
        

      if (field_value && field_value.length > 0) {
        field_value.map(item => {
          valuesToSkip.push(item.value)
        });
      }

      if (valuesToSkip.length > 0) {
        firstColumnItems = apiCol
          .filter(item => {
            const itemValue = parseInt(item.value);
            return !valuesToSkip.includes(itemValue);
          })
          .sort((a, b) => {
            const textA = a.text.toLowerCase();
            const textB = b.text.toLowerCase();
            if (textA < textB) return -1;
            if (textA > textB) return 1;
            return 0;
          });

        // secondColumnItems = apiCol
        //   .filter(item => {
        //     const itemValue = parseInt(item.value);
        //     return valuesToSkip.includes(itemValue);
        //   })
        //   .map(item => {
        //     if (apiValueDis.includes(item.value)) {
        //       item.disabled = true;
        //     }
        //     return item;
        //   })
        //   .sort((a, b) => (a.disabled === b.disabled ? 0 : a.disabled ? -1 : 1));

        secondColumnItems = apiCol
  .filter(item => {
    const itemValue = parseInt(item.value);
    return valuesToSkip.includes(itemValue);
  })
  .map(item => {
    if (apiValueDis.includes(item.value)) {
      item.disabled = true;
    }
    return item;
  })
  .sort((a, b) => {
    // Sort by disabled state first
    if (a.disabled !== b.disabled) {
      return a.disabled ? -1 : 1;
    }
    // If both items have the same disabled state, sort by text name
    const textA = a.text.toLowerCase();
    const textB = b.text.toLowerCase();
    if (textA < textB) return -1;
    if (textA > textB) return 1;
    return 0;
  });
      }else {
        // If valuesToSkip is empty, set both arrays to empty arrays
        // firstColumnItems = [];
        secondColumnItems = [];
      }

      const initial = {
        columns: {
          "column-0": {
            id: "column-0",
            title: "First column",
            items: valuesToSkip.length > 0 ? firstColumnItems : sortedApiCol,
          },
          "column-1": {
            id: "column-1",
            title: "Second column",
            items: secondColumnItems.length > 0 ? secondColumnItems : [],
          }
        },
        columnOrder: ["column-0", "column-1"]
      };
console.log(initial)
      return initial;
    } else {
      return null;
    }
  } catch (err) {
    console.error(err);
    return null;
  }
}
