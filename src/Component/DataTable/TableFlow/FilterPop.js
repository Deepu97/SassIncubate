
import React, { useState } from 'react';
// import '../../../css/style.css';
import { FilterUIContext } from './FilterUI';
import searchIcon from "../../../images/svgicon/search.svg";
import  { ReactComponent as Filter } from "../../../images/svgicon/filter.svg";
import { APIGET } from '../../../services/APIServices';
import Loading from '../../../images/Table/Loading.gif';
import Checkbox from '@mui/material/Checkbox';
import { BiChevronsLeft, BiChevronsRight } from "react-icons/bi";
//Radio Button 
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import { MasterContext } from '../../../services/MasterContext'; 
function SideBar(props){
    const {json} = React.useContext(FilterUIContext);

    const [selected,setSelected]=React.useState(0);
    return(
        json?
        <React.Fragment>
            <div className="testClass" style={{height: "calc(100% - 30px)", width: "100%"}}>
            <ul className="filterListItems pf">
                    {json.FieldsId.map((item,index)=>(<li onClick={()=>(setSelected(index))}>{item.label}</li>))}
                    </ul>
                    {json.FieldsId[selected].options?<SearchCheckBoxStatic forceUpdate={props.forceUpdate} selected={selected} FilterOpen={props.FilterOpen}/>:<SearchCheckBoxDyanmic  setTData={props.setTData} forceUpdate={props.forceUpdate} selected={selected} FilterOpen={props.FilterOpen}/>}
            </div>
        </React.Fragment>
        
        :<></>
    )
 };


 function SearchCheckBoxDyanmic(props){
    const {json,checkApplied,addFilter,removeFilter} = React.useContext(FilterUIContext);
    const setTData=props.setTData;
    const [data,setData] = React.useState();
    const [filterData,setFilterData] = React.useState();
    // const [search, setSearch] = React.useState('');
    // const [r,setR] = React.useState(true);
    let {masterData} = React.useContext(MasterContext);

    async function settingData(){
        const key = `${json.FieldsId[props.selected].srccritieria}`;
        const keys = `${json.FieldsId[props.selected].srcContext}`;
        if(masterData[keys]&&masterData[keys][key]){
            setData(masterData[keys][key])
            setFilterData(masterData[keys][key])
            //console.log(masterData)
        }else{
            return await APIGET(`${json.FieldsId[props.selected].srcContext}`+`/${json.FieldsId[props.selected].srccritieria}`).then(data=>{
              if(data)
              { setData(data.data)
                setFilterData(data.data)
                if(masterData[keys]){
                    masterData[keys][key]=data.data;
                }else{
                    masterData[keys]={}
                    masterData[keys][key]=data.data;
                } }   
            });
        }
    }

    React.useEffect(()=>{
        if(props.FilterOpen===true){
            settingData();
        }
    },[props.selected,props.FilterOpen===true]);

    React.useEffect(()=>{
        if(data){
            setTData(data.length);
        }  
    },[data]);

    const handleSearch = (event) => {
        searchData(event.target.value);
      };

    function searchData(search){
        if(search){    

            const filteredResult = data.filter((item) => {
            return String(item[json.FieldsId[props.selected].itemlable]).toLowerCase().includes(search.toLowerCase())
            
            });

            setData(filteredResult)
        }else{
            setData(filterData)
        }
    }
    // //console.log(data)
    
    function changeFilter(_id,_value){
        if(checkApplied(_id,_value)){
            removeFilter(_id,_value);
            // setR(()=>(!r));
            props.forceUpdate();
        }
        else{
            addFilter(_id,_value);
            props.forceUpdate();
            // setR(()=>(!r));
        }
    }
    
    if(data){return(
        <React.Fragment>
            <div className="filterSelectItems flx1 pr">
                <img className="pa" src={searchIcon} alt=""/>
                <input type="text" className="searchFilter" placeholder="Search by..." onChange={handleSearch}/>
                <ul className="mt12">
                    {data&&data.map((item,index)=>{
                         return (
                         <li className="df aic">
                            <Checkbox 
                                checked={checkApplied(json.FieldsId[props.selected].value,item[json.FieldsId[props.selected].srcLabel])}
                                onChange={()=>changeFilter(json.FieldsId[props.selected].value,item[json.FieldsId[props.selected].srcLabel])}
                            />
                            {/* {//console.log(item)} */}
                            <p>{item[`${json.FieldsId[props.selected].itemlable}`]}</p>
                        </li>
                        )
                        }
                        )
                     }
                </ul>
            </div>
        </React.Fragment>
        
    )
}
    else {
        return (<><div className='loading'><img src={Loading} alt="Loading..." /></div></>)
         }
 };
 function SearchCheckBoxStatic(props){    
    const {json,appliedFilter,checkApplied,addFilter,setAppliedFilter,removeFilter} = React.useContext(FilterUIContext);

    // const [r,setR] = React.useState(true);
    const [data,setData] = React.useState();
    async function settingData(){
        setData(await APIGET(`${json.FieldsId[props.selected].srcContext}`+`/${json.FieldsId[props.selected].srccritieria}`).then(data=>data.data));
        return null;
    }
    React.useEffect(()=>{
      if(props.FilterOpen===true){
            // settingData();
        }
    },[props.selected]);

    function changeFilter(_id,_value){
        if(checkApplied(_id,_value)){
            removeFilter(_id,_value);
            props.forceUpdate();
            // setR(()=>(!r));
        }
        else{
            addFilter(_id,_value);
            props.forceUpdate();
            // setR(()=>(!r));

        }
    }

    if(json.FieldsId[props.selected].options){return(
        <React.Fragment>
            <div className="filterSelectItems flx1 pr">
                <svg className="pa">{/*<use xlink:href="#search"><use*/}</svg>
                {/* <input type="text" className="searchFilter" placeholder="Search by..."/> */}
                <ul className="mt12">

                <RadioGroup
                                aria-labelledby="demo-controlled-radio-buttons-group"
                                name="controlled-radio-buttons-group"
                                onChange={(event)=>{
                                        setAppliedFilter((appliedFilter)=>{
                                            let tempF = appliedFilter
                                            tempF[`${json.FieldsId[props.selected].value}`] = []
                                            return (tempF);
                                        })
                                        changeFilter(json.FieldsId[props.selected]['value'],event.target.value);
                                    }
                                }
                                value={appliedFilter[`${json.FieldsId[props.selected]['value']}`]}
                            >
                    {json.FieldsId[props.selected].options.map((item,index)=>{
                         return (
                         <li className="df aic">
                            {/* <Checkbox  
                                checked={checkApplied(item['srcLabel'],item['value'])}
                                onChange={()=>changeFilter(item['srcLabel'],item['value'])}
                            /> */}
                                <FormControlLabel value={item['value']} control={<Radio />} label={item[`label`]} />
                            {/* <p>{item[`label`]}</p> */}
                        </li>
                        )
                        }
                    )
                }

            </RadioGroup>
                </ul>
            </div>
        </React.Fragment>
        
    )}
    else {
        if(props.selected||props.selected===0 && props.FilterOpen===true)
            {
                // settingData();
            }
        return (<></>)
    }
 };

 function FilterFooter (props){
    const {appliedFilter,ChangeAPIPath,removeFilter} = React.useContext(FilterUIContext);
    var listCount,listWidth,scrollWidth;
    const [count,setCount]=useState(0)
    // var count = 0;
    function removeButton(_id,_value){
        removeFilter(_id,_value);
        props.forceUpdate();
    }
    const listArry = Object.keys(appliedFilter)[0];
    const listArryk = Object.keys(appliedFilter)[1];
    if(listArryk){
        listCount = appliedFilter[listArry].length;
        listWidth = listCount*75;
        scrollWidth = listWidth-432+100;
    }else{
        listCount = appliedFilter[listArry].length;
        listWidth = listCount*75;
        scrollWidth = listWidth-432;
    }
  
 
    
    function setScrollPosition(direction) {
        // alert(count > -scrollWidth)
        // alert(count <= 0)
        //console.log(count, -scrollWidth)
      if (direction === "increment" && count !== 0) {
        setCount (count+100); 
      } else if (direction === "decrement" && (count > -scrollWidth && count <= 0)) {
        setCount (count-100); 
      }
      const element = document.querySelector(".filterSelectedItems ul");
      element.style.transform = `translateX(${count}px)`;
    }
    

    return(
        <React.Fragment>
            <div className="filterSelectedItems flx100 b0">
                <ul className="df aic">
               {Object.keys(appliedFilter).map((key,index)=>{
                        return (
                            (appliedFilter[key])?
                            appliedFilter[key].map((item,_i)=>{
                                return (<li>
                                            {`${item}`}
                                            <span onClick={()=>removeButton(key,item)}>x</span>
                                        </li>);
                            })
                        :null)
                    }
                    )}
             
                    {/* <li>Opt-Out<span>x</span></li>
                    <li>Active<span>x</span></li>
                    <li>SMS Consent<span>x</span></li>
                    <li>Perpetual<span>x</span></li> */}
                    {/* <li className="clearFilter" onClick={()=>clearFilter()}>Clear<span>X</span></li> */}
                </ul>
                <div className="scroalinglist">
                <div className={count === 0 ? "scroalingleft disable" : "scroalingleft"}><BiChevronsLeft onClick={() => setScrollPosition("increment")}/></div>
                <div className={count > -scrollWidth && count <= 0 ? "scroalingright" : "scroalingright disable"}><BiChevronsRight onClick={() => setScrollPosition("decrement")}/></div>
                </div>
                <div className="submitFilter"  onClick={()=>{
                            props.closeFunction();
                            ChangeAPIPath();
                    }}>Submit</div>
            </div>
        </React.Fragment>
    )
 };

export default function FilterPop(props){
    const setTData=props.setTData;
    const {appliedFilter,clearFilter,getCount} = React.useContext(FilterUIContext);

        // const style={
        //     border:"2px solid",
        //     minWidth:"300px",
        //     minHeight:"20px"
        // }

    
    function FilterCount(){
        return(
            <div className="df aic resetFilter"><span className="imgc">{getCount()}</span> <div className="imgc" onClick={()=>clearFilter()}>Clear Filter</div></div>
            );
    }
const [open,setOpen] = React.useState(false);
function CloseUi(){
    setOpen((prev)=>(!prev))
}
 return (
    <React.Fragment>
         <div className="filterGrp pr" 
            // onClick={()=>{setSearchQuery()}}
         >
            <input 
                type="checkbox" 
                checked={open} 
                className="ddSelectBox"
                onClick={CloseUi}
            />
            <div className="filterInner df jcsb">
                <div className="filters df jcsb">
                    <div className="filterTitle df aic">
                        <Filter /> Filters 
                    </div>
                    {getCount()>0?<FilterCount/>:null}
                </div>
                <div className="filterList df fww">
                        <SideBar forceUpdate={props.forceUpdate} FilterOpen={open}  setTData={setTData} />
                        {(Object.keys(appliedFilter).length>0)?<FilterFooter closeFunction={CloseUi} forceUpdate={props.forceUpdate}/>:null}
                </div>
            </div>
        </div>
    </React.Fragment>
 )
}