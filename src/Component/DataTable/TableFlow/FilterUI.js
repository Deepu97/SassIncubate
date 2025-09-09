import { width } from '@mui/system';
import React, { useEffect } from 'react';
// import Select from './Select';
import FilterPop from './FilterPop'
// import Search from './SearchBox';
// import DownloadButton from './DownloadButton';
// import ButtonGroup from './ButtonGroup';

// import '../../../css/style.css';


import { APIGET } from '../../../services/APIServices';
import { useState } from 'react';

export const FilterUIContext = React.createContext({});



function FilterHtmlUI(props){
    const {json,appliedFilter,filteredData,setSearchQuery,ChangeAPIPath,getCount,checkApplied,addFilter,removeFilter} = React.useContext(FilterUIContext);
const [searchdata,setSearchData]=React.useState()
const [tdata,setTData]=React.useState()
    function removeButton(_id,_value){
        removeFilter(_id,_value);
        props.forceUpdate();
    }
    return(
        <React.Fragment>
            <div className="policy-filter-area ">
                            <div className="filter-top-section df pr">
                                    {/* {json?<Select forceUpdate={props.forceUpdate}/>:null} */}
                                    <FilterPop
                                            forceUpdate={props.forceUpdate}                                     
                                            setTData={setTData}                                     
                                            length={Object.keys(appliedFilter).length}
                                    />
                                    {/* <Search forceUpdate={props.forceUpdate} setSearchData={setSearchData}/>
                                    {json?<DownloadButton forceUpdate={props.forceUpdate}/>:<p className="fs">Showing Filtered Results {searchdata?searchdata:filteredData.length} out of {filteredData.length}</p>} */}
                            </div>
                            {(Object.keys(appliedFilter).length>0)?<div className="">
                                <div className="df jcsb">
                                    <ul className="nav-flow filtr-done df">
                                    {Object.keys(appliedFilter).map((key,index)=>{
                                        return (
                                            (appliedFilter[key])?
                                            appliedFilter[key].map((item,_i)=>{
                                                return (<li>
                                                            {`${item}`}
                                                            {/* <span onClick={()=>removeButton(key,item)}>x</span> */}
                                                        </li>);
                                            })
                                        :null)
                                    }
                                    )}
                                    </ul>
                                    <div className="fs"><p>Showing Filtered Results {filteredData.length} out of {tdata}</p></div>
                                </div>
                            </div>:null}
                        </div>
        </React.Fragment>
    )
}

export default function FilterUI(props){
    var data ;
    const displayFilter='true';
    var setSearchQuery=props.setSearchQuery;
    var filteredData=props.filteredData;
    var columns=props.columns;
    var contextHeading=props.contextHeading;
    var json = props.filterJson;
    const [r,setR] =React.useState(true);
    async function settingData(){
        data =(await APIGET(props.apiPath+`/all`).then(data=>data.data));
        return null;
    }
    // React.useEffect(()=>{
    //     settingData();
    // },[])

    const style = {
        // display:'flex',
        position:'relative',
        zIndex:'6',
        // minWidth:'100px',
        justifyContent:"space-between",
        flexWrap: "wrap",
        // marginTop: '15px',
        //  width: '100%',
        padding: '0',
        boxSizing: 'border-box',
    }
    let filterCount;
    const [appliedFilter,setAppliedFilter] = React.useState({})
    // const [filterCount,setFilterCount]=React.useState([]);
    function getCount(){
        let count=0;
        Object.keys(appliedFilter).map((key,index)=>(
            appliedFilter[key].map((item,index)=>{
                count++;
            })
        ))
        return count;
    }

    // React.useEffect(()=>{
    //     filterCount=>getCount();
    // })
    function removeFilter(_id,_value){
        // setAppliedFilter((appliedFilter)=>(appliedFilter.splice(index,1)));
        let temp = appliedFilter;
        if(temp[`${_id}`]&&temp[`${_id}`].length>0){
            if(temp[`${_id}`].indexOf(_value)>=0){
                temp[`${_id}`].splice(temp[`${_id}`].indexOf(_value),1);
            }
        }
        if(!temp[`${_id}`].length>0){
            delete temp[`${_id}`];
            ChangeAPIPath();
        }
        setAppliedFilter(temp);
         
         
    }
    function addFilter(_id,_value){
        // setAppliedFilter((appliedFilter)=>(appliedFilter.append(item)));
        //console.log(appliedFilter)
        let temp = appliedFilter;
        if(temp[`${_id}`]&&temp[`${_id}`].length>0){
            if(!temp[`${_id}`].indexOf(_value)>=0){
                temp[`${_id}`].push(_value);
            }
            else{
                removeFilter(_id,_value);
            }
        }
        else{
            temp[`${_id}`] = [_value];
        }
        setAppliedFilter(temp);
         
         
    }
    function checkApplied(_id,_value){
        if(appliedFilter[`${_id}`]&&appliedFilter[`${_id}`].indexOf(_value)>=0){
            return true;
        }
        else {
            return false;
        }
    }
    function clearFilter(){
        setAppliedFilter({});
        props.funcApiPath('');

    }
    function forceUpdate(){
        setR(()=>(!r));
    }

    function CreateQuery(){
        //console.log(appliedFilter)
        let str ="" ;
        // if(json.optionalAPIVariable){str +=`${json.optionalAPIVariable}&`;}
        Object.keys(appliedFilter).map((key,index)=>{
            if(appliedFilter[`${key}`].length>0){
                str+=key.toString()+`=`;
                appliedFilter[`${key}`].map((item,_in)=>{
                    str += item;
                    if(_in!==appliedFilter[`${key}`].length-1){
                        str+=`,`;
                    }
                })
                str +=`&`
            }
        })
        // str +=`&`
        return str;
    }
    function ChangeAPIPath(){
        props.funcApiPath(CreateQuery());
    }
    // React.useEffect(()=>{
    // //  ChangeAPIPath();   
    // })

    


    return (
(displayFilter==='true')?
    <React.Fragment>
        <FilterUIContext.Provider value={{removeFilter ,columns,setSearchQuery,filteredData,ChangeAPIPath,getCount,clearFilter,checkApplied,addFilter,json,appliedFilter,setAppliedFilter}}>
            <div style={style}>
                    {/* <ButtonGroup appliedFilter={[...appliedFilter]} removeFilter={removeFilter}/> */}
                    <FilterHtmlUI forceUpdate={forceUpdate}/>
            </div>
        </FilterUIContext.Provider>
    </React.Fragment>
:
null);
}
