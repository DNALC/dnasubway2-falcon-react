import * as Ariakit from "@ariakit/react";
import * as React from "react";
import { flushSync } from "react-dom";
import "./selectariakit.css";
import { Box, Button, Stack } from "@mui/material";
import { blue } from "./Colors";
const MenuContext = React.createContext(null);

const Menu = React.forwardRef(function Menu(
  { label, children, ...props },
  ref,
) {
  const parent = React.useContext(MenuContext);
  const isSubmenu = !!parent;

  const menu = Ariakit.useMenuStore({
    placement: isSubmenu ? "right-start" : "bottom-start",
    animated: isSubmenu ? 500 : false,
  });

  const open = Ariakit.useStoreState(menu, "open");
  const autoFocusOnShow = Ariakit.useStoreState(menu, "autoFocusOnShow");

  // By default, submenus don't automatically receive focus when they open.
  // But here we want them to always receive focus.
  React.useLayoutEffect(() => {
    if (!autoFocusOnShow) {
      menu.setAutoFocusOnShow(true);
    }
  }, [autoFocusOnShow, menu]);

  // We only want to delay hiding the menu, so we immediately stop the
  // animation when it's opening.
  React.useLayoutEffect(() => {
    if (open) {
      menu.stopAnimation();
    }
  }, [open, menu]);

  const contextValue = React.useMemo(
    () => ({
      getWrapper: () => parent?.getWrapper() || menu.getState().popoverElement,
      getMenu: () => menu.getState().baseElement,
      getOffsetRight: () =>
        (parent?.getOffsetRight() ?? 0) +
        (menu.getState().baseElement?.offsetWidth ?? 0),
    }),
    [menu, parent],
  );

  // Hide the submenu when it's not visible on scroll.
  React.useEffect(() => {
    if (!parent) return;
    const parentWrapper = parent.getWrapper();
    if (!parentWrapper) return;
    let timeout = 0;
    const onScroll = () => {
      clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        // In right-to-left layouts, scrollLeft is negative.
        const scrollLeft = Math.abs(parentWrapper.scrollLeft);
        const wrapperOffset = scrollLeft + parentWrapper.clientWidth;
        if (wrapperOffset <= parent.getOffsetRight()) {
          // Since the submenu is not visible anymore at this point, we want
          // to hide it completely right away. That's why we syncrhonously
          // hide it and immediately stops the animation so it's completely
          // unmounted.
          flushSync(menu.hide);
          menu.stopAnimation();
        }
      }, 100);
    };
    parentWrapper.addEventListener("scroll", onScroll);
    return () => parentWrapper.removeEventListener("scroll", onScroll);
  }, [parent, menu.hide, menu.stopAnimation]);

  const renderMenuButton = (menuButtonProps) => (
    <Ariakit.MenuButton
      store={menu}
      showOnHover={false}
      className="button"
      render={<button />}
      {...menuButtonProps}
    >
      <span className="label">{label}</span>
      <Ariakit.MenuButtonArrow />
    </Ariakit.MenuButton>
  );

  const wrapperProps = {
    // This is necessary so Chrome scrolls the submenu into view.
    style: { left: "auto" },
    className: !isSubmenu ? "menu-wrapper" : "",
  };

  const autoFocus = (element) => {
    if (!isSubmenu) return true;
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: "nearest", inline: "start" });
    return false;
  };

  return (
    <>
      {isSubmenu ? (
        // If it's a submenu, we have to combine the MenuButton and the
        // MenuItem components into a single component, so it works as a
        // submenu button.
        <Ariakit.MenuItem
        hideOnClick={false}
          ref={ref}
          focusOnHover={false}
          className="menu-item"
          {...props}
          render={renderMenuButton}
        />
      ) : (
        // Otherwise, we just render the menu button.
        renderMenuButton({ ref, ...props })
      )}
      <Ariakit.Menu
        
        store={menu}
        className="menu"
        unmountOnHide
        portal={isSubmenu}
        portalElement={parent?.getWrapper}
        wrapperProps={wrapperProps}
        autoFocusOnShow={autoFocus}
        autoFocusOnHide={autoFocus}
        overflowPadding={isSubmenu ? 0 : 8}
        gutter={isSubmenu ? 0 : 8}
        flip={!isSubmenu}
        getAnchorRect={(anchor) => {
          return (
            parent?.getMenu()?.getBoundingClientRect() ||
            anchor?.getBoundingClientRect() ||
            null
          );
        }}
      >
        <MenuContext.Provider value={contextValue}>
          {isSubmenu && (
            <>
              <div className="header">
                <Ariakit.MenuItem
                  hideOnClick={false}
                  focusOnHover={false}
                  onClick={menu.hide}
                  className="menu-item"
                  aria-label="Back to parent menu"
                  render={<button />}
                >
                  <Ariakit.MenuButtonArrow placement="left" />
                </Ariakit.MenuItem>
                <Ariakit.MenuHeading className="heading">
                  {label}
                </Ariakit.MenuHeading>
              </div>
              <MenuSeparator />
            </>
          )}
          {children}
        </MenuContext.Provider>
      </Ariakit.Menu>
    </>
  );
});

 const MenuItem = React.forwardRef(function MenuItem(
  { label, ...props },
  ref,
) {
  return (
    <Ariakit.MenuItem
      className="menu-item"
      focusOnHover={false}
      render={<button ref={ref} {...props} />}
      hideOnClick={false}
    >
      {label}
    </Ariakit.MenuItem>
  );
});

 const MenuSeparator = React.forwardRef(
  function MenuSeparator(props, ref) {
    return <Ariakit.MenuSeparator ref={ref} className="separator" {...props} />;
  },
);

 const MenuGroup = React.forwardRef(function MenuGroup(
  { label, ...props },
  ref,
) {
  return (
    <Ariakit.MenuGroup ref={ref} className="group" {...props}>
      {label && (
        <Ariakit.MenuGroupLabel className="group-label">
          {label}
        </Ariakit.MenuGroupLabel>
      )}
      {props.children}
    </Ariakit.MenuGroup>
  );
});

export default function SelectAriaKit({ projectData, type }){
//   React.useEffect(() => {
//     const fetchData = async (data) => {
//       const result = await getData("reference_sets");
//       setData(result);
//       const sResult = await getData("sample_sets");
//       setSData(sResult);
//       setLoading(false); 
//     };
//     fetchData();
//   },[]);
//   const [selectedType, setSelectedType] = React.useState("");
   
//   const [dType, setDType] = React.useState([]);
//  const [data, setData] = useState(null);
//  const [sData, setSData] = useState(null);
  const [value, setValue]=React.useState([]);
    return(
      <Stack direction={'row'} width='100%'>
        <div style={{alignContent:'center', width:'100%'}}>
        
            <Ariakit.SelectProvider value={value} setValue={setValue}> 
              <Ariakit.SelectLabel style={{fontFamily:'poppins'}}>Select</Ariakit.SelectLabel>
              <div style={{display:'flex', flexDirection:'row', width:'100%'}}>
              <Menu hideOnClick={false}  render={<Ariakit.Select style={{width:'100%', height:'auto', minHeight:'44px'}}><div style={{flexWrap:'wrap', display:'flex', width:'100%'}}>{value.map((item)=><Box sx={{m:.25, py:.25, px:1, borderRadius:2,fontSize:'0.7rem', backgroundColor:'#F0F0F0'}}>{item}</Box>)}</div><Ariakit.SelectArrow style={{width:'100%',display:'flex', justifyContent:'end'}}></Ariakit.SelectArrow></Ariakit.Select>}>

              <Menu label="COI" style={{border:'none'}}>
                
       
                <Ariakit.SelectGroup>
                    <Ariakit.SelectGroupLabel className='select-group-label'>Reference Data</Ariakit.SelectGroupLabel>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'ref 1'} value={'ref 1'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>ref 1</Ariakit.SelectItem>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'ref 2'} value={'ref 2'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>ref 2</Ariakit.SelectItem>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'ref 3'} value={'ref 3'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>ref 3</Ariakit.SelectItem>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'ref 4'} value={'ref 4'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>ref 4</Ariakit.SelectItem>
               
                </Ariakit.SelectGroup>
                <Ariakit.SelectGroup>
                    <Ariakit.SelectGroupLabel className='select-group-label'>Sample Sets</Ariakit.SelectGroupLabel>
                
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'sample 1'} value={'sample 1'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>sample 1</Ariakit.SelectItem>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'sample 2'} value={'sample 2'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>sample 2</Ariakit.SelectItem>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'sample 3'} value={'sample 3'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>sample 3</Ariakit.SelectItem>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'sample 4'} value={'sample 4'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>sample 4</Ariakit.SelectItem>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} key={'sample 5'} value={'sample 5'}><Ariakit.SelectItemCheck></Ariakit.SelectItemCheck>sample 5</Ariakit.SelectItem>

                </Ariakit.SelectGroup>
            
         
                   
        
          </Menu>
          <Menu label="RBCL"  style={{border:'none'}}>
          <Ariakit.SelectGroup>
                    <Ariakit.SelectGroupLabel className='select-group-label'>Reference Data</Ariakit.SelectGroupLabel>
                    <Ariakit.SelectItem render={<MenuItem style={{border:'none'}}/>} value='Option 1'/>
                </Ariakit.SelectGroup>
           
                    
           </Menu>
            
</Menu>
  <Button
           size='small' variant='contained' sx={{backgroundColor:blue,fontFamily:'poppins', textTransform:'none', textWrap:'nowrap', height:'fit-content', minHeight:'44px', px:4, ml:1}} >
            Add to Project
          </Button></div>
      </Ariakit.SelectProvider>
       
        </div> 
    
        </Stack>
    )
}