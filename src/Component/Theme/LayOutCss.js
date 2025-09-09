
import {
  makeStyles,
} from '@mui/styles';
const drawerWidth = 260;
const colr = '#589ade';
const colr_2 = '#589ade14';
const colr_3 = '#589ade8a4d';
const colr_4 = '#589ade8a';
const rd = '6px';
const bttnColor = '#1C252E';
const useStyles = makeStyles((theme) => ({
  MainSection: {
    display: 'flex',
    flexDirection: 'column',
    // inlineSize: '100%',
    inlineSize: 'calc(100% - 260px)',
    marginLeft: 'auto',
    background: 'white',
    '&  .mainSection': {
      // padding: '20px',
      margin: '24px',
      // backgroundColor: '#fff',
      color: '#2e263de6',
      // WebkitTransition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
      // transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
      borderRadius: rd, marginBlockStart: '2.1rem',
      // height: '100vh',
      '& .containers': {
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '20px 20px',
      }
    },
  },
  mainBox: {
    display: 'flex',
    background: 'white',
    width: '100%',
    // minHeight: '100vh'
  },
  sideMenu: {
    width: drawerWidth,
    height: '100vh',
    position: 'fixed',
    borderRight: '1px solid #8080804f',
    '& .scrollbar-container': {
      position: 'relative',
      height: `calc(100vh - 105px)`,
      width: '258px',
      overflow: 'auto',
      padding: '0 10px',
      '& .title': {
        marginBlockStart: '1rem',
        display: "flex",
        alignItems: "center",
        inlineSize: "100%",
        position: "relative",
        overflow: "hidden",
        color: "#2e263d66",
        paddingInline: "0",
        paddingBlock: "0.4375rem",
        gap: "0.625rem",
        '& h5': {
          fontSize: '14px',
          color: '#2e263d66',
          fontWeight: 400,
          margin: 0,
        },
        // '&::before': {
        //   content: '""',
        //   blockSize: '1px',
        //   inlineSize: '0.875rem',
        //   backgroundColor: "#2e263d1f",
        // },
        // '&::after': {
        //   content: '""',
        //   blockSize: "1px",
        //   WebkitBoxFlex: "1",
        //   WebkitFlexGrow: "1",
        //   msFlexPositive: "1",
        //   flexGrow: 1,
        //   backgroundColor: "#2e263d1f",
        // }
      },
      '& .activeMenu': {
        background: colr,
        color: '#fff !important',
        '& .MuiListItemIcon-root': {
          '& svg': {
            color: '#fff !important'
          }
        }
      },
      '& .activeNestedMenu': {
        background: 'linear-gradient(270deg, #8c57ff, rgb(197, 171, 255) 100%) !important',
        // background: 'gray !important',
      },
      '& .itemList': {
        position: 'relative',
        marginBlockStart: '0.375rem',
        '& .MuiButtonBase-root': {
          display: "flex",
          WebkitBoxAlign: "center",
          alignItems: "center",
          minBlockSize: "30px",
          textDecoration: "none",
          color: "#56535d",
          boxSizing: "border-box",
          cursor: "pointer",
          paddingBlock: "0.5rem",
          transition: "padding-inline-start 300ms ease-in-out 0s",
          paddingInline: "1.375rem 0.875rem",
          borderRadius: rd,          // borderEndEndRadius: "50px",
          position: 'relative',
          marginBlockStart: '0.375rem',
          // '& :hover':{
          //   background: "#e5e5eb",
          // },
          '& .MuiListItemText-root': {
            margin: 0,
            '& span': {
              fontSize: '0.875rem',
            }
          },
          '& .MuiListItemIcon-root': {
            minWidth: '30px',
            '& svg': {
              fontSize: '1.2rem',
              color: '#2f2b38'
            }
          }
        },
        "& .MuiCollapse-wrapper": {
          '& .MuiCollapse-root .MuiButtonBase-root': {
            paddingLeft: '37px'
          },
          '& .activeMenu': {
            background: '#e6e7ec !important',
            color: '#56535d !important',
            '& .MuiListItemIcon-root': {
              '& svg': {
                color: '#56535d !important'
              }
            }
          }
        }
      }
    },
    '& .menu-footer-bar': {
      position: 'fixed',
      bottom: 0,
      width: "259px",
      background: '#fff',
      height: '38px',
      '& img': {
        width: "259px",
        filter: 'saturate(0.7)',
      },
      '& .MuiTypography-root': {
        position: 'absolute',
        bottom: '10px',
        fontSize: '12px',
        marginLeft: '10px',
      }
    }
  },

  header: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'sticky',
    background: '#fff',
    borderBottom: '1px solid #8080804f',
    top: 0,
    zIndex: 9,
    '& .headerScrl': {
      backdropFilter: "blur(9px)",
      backgroundColor: "#ffffffd9",
      paddingInline: "24px",
      boxShadow: "0 4px 8px -4px #2e263d6b",
      borderEndStartRadius: "6px",
      borderEndEndRadius: "6px",
    },
    '& .headerNav': {
      position: 'sticky',
      insetBlockStart: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      // inlineSize: 'calc(100% - 48px)',
      width: '100%',
      minBlockSize: '64px',
      '& .logoBox': {
        width: drawerWidth,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'padding-inline 300ms ease-in-out 0s',
        '& .logo': {
          display: 'flex',
          alignItems: 'center',
          '& .logoIcon': {
            color: '#8c57ff',
            fontSize: "22px",
          },
          '& img': {
            width: '190px'
          },
          '& .logoName': {
            fontSize: "1.25rem",
            lineHeight: 1.2,
            fontWeight: 600,
            letterSpacing: "0.15px",
            textTransform: "uppercase",
            transition:
              "margin-inline-start 300ms ease-in-out 0s, opacity 300ms ease-in-out 0s",
            opacity: 1,
            marginInlineStart: "10px"
          },
        },
      },
      '& .hnav': {
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        alignItems: "center",
        padding: '10px 15px',
        '& .srchBox': {
          display: "flex",
          gap: '0.5rem',
          justifyContent: "space-between",
          alignItems: "center",
          '& svg': {
            fontSize: '30px',
            color: '#2e263de6',
          }
        },
        '& .avatar': {
          position: "relative",
          display: 'flex',
          // border: `1px solid ${colr}`,
          WebkitAlignItems: "center",
          WebkitBoxAlign: "center",
          msFlexAlign: "center",
          alignItems: "center",
          WebkitBoxPack: "center",
          msFlexPack: "center",
          WebkitJustifyContent: "center",
          justifyContent: "center",
          WebkitFlexShrink: "0",
          msFlexNegative: "0",
          flexShrink: 0,
          borderRadius: rd,
          overflow: "hidden",
          WebkitUserSelect: "none",
          MozUserSelect: "none",
          msUserSelect: "none",
          userSelect: "none",
          color: "rgb(46 38 61 / 90%)",
          '& img': {
            width: "40px",
            height: "40px",
            textAlign: "center",
            objectFit: "cover",
            color: "transparent",
            textIndent: "10000px"
          },
          '& h3': {
            width: "100%",
            height: "100%",
            textAlign: "center",
            objectFit: "cover",
            color: "transparent",
            textIndent: "10000px"
          }
        }
      }
    },
  },
  profilePage: {

    overflow: 'hidden',
    '& .MuiList-root': {
      overflow: 'auto',
      height: '85%',
    },
    '& .MuiCard-root': {
      boxShadow: '0 0 2px 0 rgba(145 158 171 / 0.2), 0 12px 24px -4px rgba(145 158 171 / 0.12)',
    },
    '& .MuiTypography-h6': {
      margin: "0px",
      fontFamily:
        '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      fontWeight: 600,
      fontSize: "1.0625rem",
      lineHeight: 1.55556,
      WebkitBoxFlex: "1",
      flexGrow: 1
    },
    '& .MuiTabs-root': {
      fontFamily: '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      minHeight: "38px",
      flexShrink: 0,
      WebkitBoxAlign: "center",
      alignItems: "center",
      backgroundColor: "#f4f6f8",
      '& .MuiTabs-scroller': {
        padding: '8px',
        '& .MuiTabs-flexContainer': {
          '& .MuiTab-root': {
            padding: "8px 16px",
            zIndex: 1,
            minHeight: "auto",
            '& .MuiTab-iconWrapper': {
              height: "24px",
              minWidth: "24px",
              lineHeight: 0,
              cursor: "default",
              WebkitBoxAlign: "center",
              alignItems: "center",
              display: "inline-flex",
              WebkitBoxPack: "center",
              justifyContent: "center",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#118D57",
              backgroundColor: "rgba(34 197 94 / 0.16)",
              whiteSpace: "nowrap",
              padding: "0px 6px",
              borderRadius: "6px",
              transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)"
            }
          },
          '& .Mui-selected': {
            color: "#1C252E",
            fontWeight: 600,
            // backgroundColor: '#fff',
            borderRadius: '10px',
            '& .MuiTab-iconWrapper': {
              color: "#fff !important",
              backgroundColor: "#22C55E !important",
            }
          }
        }
      },
      '& .MuiTabs-indicator': {
        // paddingTop: "8px",
        // paddingBottom: "8px",
        // height: "100%",
        backgroundColor: "#1C252E"
      }
    },
    '& .tab-page': {
      '& .post-input': {
        '& textarea': {
          fontFamily: '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: '400',
          width: '100%',
          maxWidth: '100%',
          fontSize: '1rem',
          lineHeight: '1.4375em',
          color: 'rgb(28, 37, 46)',
          boxSizing: 'border-box',
          position: 'relative',
          cursor: 'text',
          display: 'inline-flex',
          WebkitBoxAlign: 'center',
          alignItems: 'center',
          padding: '16px',
          marginBottom: '24px',
          borderRadius: '8px',
          border: '1px solid rgba(145, 158, 171, 0.2)',
          height: '71px',
        }
      },
      '& .post-btn': {
        display: "flex",
        WebkitBoxAlign: "center",
        alignItems: "center",
        WebkitBoxPack: "justify",
        justifyContent: "space-between",
        '& .MuiButton-contained': {
          cursor: "pointer",
          userSelect: "none",
          verticalAlign: "middle",
          fontFamily:
            '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: 600,
          fontSize: "0.775rem",
          lineHeight: 1.71429,
          minWidth: "60px",
          boxShadow: "none",
          color: "#fff",
          backgroundColor: "#1C252E",
          outline: "0px",
          margin: "0px",
          textDecoration: "none",
          padding: "4px 8px",
          borderWidth: "0px",
          borderStyle: "initial",
          borderImage: "initial",
          borderRadius: "8px",
          transition:
            "background-color 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1), border-color 250ms cubic-bezier(0.4, 0, 0.2, 1), color 250ms cubic-bezier(0.4, 0, 0.2, 1)",
          borderColor: "currentcolor"
        }
      }
    }

  },
  srchBox: {
    display: "flex",
    gap: '0.5rem',
    justifyContent: "space-between",
    alignItems: "center",
    '& .srchBtn': {
      gap: "10px",
      borderRadius: "6px",
      display: "flex",
      // justifyContent: "space-between",
      background: "#e9e9e96e",
      padding: "5px 10px",
      cursor: 'pointer',
      '& svg': {
        fontSize: '30px',
        color: '#2e263de6',
      }
    },
  },
  globalSearch: {
    '& .MuiBox-root': {
      padding: '24px',
      borderBottom: 'solid 1px #919eab33',
      '& .MuiFormControl-root': {
        '& .MuiInputBase-root': {
          fontFamily:
            '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          color: "#1c252e",
          '& .MuiInputAdornment-root': {
            display: "flex",
            color: "#637381",
          },
          '& .MuiInputBase-input': {
            fontStyle: "inherit",
            fontVariant: "inherit",
            fontStretch: "inherit",
            fontOpticalSizing: "inherit",
            fontSizeAdjust: "inherit",
            fontKerning: "inherit",
            fontFeatureSettings: "inherit",
            fontVariationSettings: "inherit",
            letterSpacing: "inherit",
            color: "currentcolor",
            padding: "4px 0px 5px",
            border: "0px",
            outline: "0px",
            boxSizing: "content-box",
            background: "none",
            height: "1.4375em",
            margin: "0px",
            WebkitTapHighlightColor: "transparent",
            display: "block",
            minWidth: "0px",
            width: "100%",
            animationName: "mui-auto-fill-cancel",
            animationDuration: "10ms",
            fontFamily:
              '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
            fontWeight: 600,
            fontSize: "1.0625rem",
            lineHeight: 1.55556
          },
          '& .MuiOutlinedInput-notchedOutline': {
            border: 0,
          }
        }
      }
    },
    '& .MuiDialogContent-root': {
      height: '400px',
      '& .MuiList-root': {
        padding: 0,
        '& .MuiButtonBase-root': {
          borderBottom: '1px dashed #80808038',
          '&:hover': {
            border: `1px dashed ${colr}`,
            borderRadius: "8px",
            backgroundColor: colr_2
          },
          '& .MuiListItemText-root': {
            margin: 0,
            '& .MuiTypography-root.MuiTypography-body1': {
              fontFamily:
                '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
              fontWeight: 600,
              fontSize: "0.875rem",
              lineHeight: 1.57143,
              textTransform: "capitalize"
            },
            '& .MuiTypography-root.MuiTypography-body2': {
              margin: "0px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              color: "#637381",
              display: "block",
              fontFamily:
                '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
              fontWeight: 400,
              fontSize: "0.75rem",
              lineHeight: 1.5
            }
          }
        }
      }
    }
  },
  profile: {
    position: "fixed",
    zIndex: 1,
    minWidth: "240px",
    right: '50px',
    top: '80px',
    background: "#fff",
    borderRadius: rd, boxShadow: '0 4px 8px -4px #2e263d6b',
    '& .profile-drawrer-image': {
      display: "flex",
      padding: "10px",
      gap: "10px",
      alignItems: "center",
      '& .avatar': {
        width: '50px',
        borderRadius: rd,
        height: '50px',
        overflow: 'hidden',
        '& img': {
          width: '100%'
        }
      },
      '& .avatar_1': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        border: `1px solid ${colr}`,
        color: '#ea9d2c',
        '& h1': {
          margin: 0
        }
      },
      '& .adminList': {
        display: "grid",
        '& p': {
          margin: 0,
          fontWeight: 400,
          fontSize: "0.8125rem",
          lineHeight: 1.3846154,
          letterSpacing: "0.4px",
          color: "#2e263d66",
          display: "inline-block"
        },
        '& span': {
          margin: 0,
          fontSize: "0.9375rem",
          lineHeight: 1.46667,
          color: '#2e263de6',
          fontWeight: 500,
        }
      }
    },
    '& hr': {
      margin: "0",
      borderWidth: "0",
      borderStyle: "solid",
      borderColor: "#2e263d1f",
      borderBottomWidth: "thin"
    },
    '& .profile-drawrer-list ul': {
      margin: 0,
      listStyle: 'none',
      cursor: 'pointer',
      '& li': {
        padding: '6px 16px',
      }
    },
    '& .profileLogout': {
      padding: '6px 16px',
      '& button': {
        cursor: 'pointer',
        border: "1px solid #d0cfd2",
        padding: "6px 0px",
        width: "100%",
        borderRadius: rd, background: "#e64449",
        color: "#fff",
        fontSize: "14px",
        fontWeight: 600
      }
    },
  },
  btnPanel: {
    display: 'flex',
    padding: '20px 0',
    gap: '20px',
    '& .btnSmt': {
      background: '#8f5cff',
      padding: '12px 25px',
      border: 0,
      color: '#fff',
      fontSize: '14px',
      borderRadius: rd, fontWeight: 600,
    }
  },
  ColumnFormSeparator: {
    backgroundColor: "#fff",
    overflow: 'auto',
    minWidth: '400px',
    height: '100%',
    color: "#2e263de6",
    WebkitTransition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
    transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: 'rgba(145, 158, 171, 0.16) 0px 1px 2px 0px',
    borderRadius: rd,
    // boxShadow: '0px 4px 10px rgb( 46 38 61 / 0.2)',
    // overflow: "hidden",
    '& .fromHeadingPanel': {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '20px',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 9,
      background: '#1565c0',
      '& h2': {
        margin: '0',
        // fontFamily: "'__Inter_f4e166', '__Inter_Fallback_f4e166'",
        fontWeight: 500,
        fontSize: "1.125rem",
        lineHeight: 1.5556,
        color:"white",
        display: "block"
      }
    },
    '& hr:first-of-type': {
      position: 'sticky',
      top: '68px',
      zIndex: 1,
    },
    '& hr': {
      margin: "0",
      borderWidth: "0",
      borderStyle: "solid",
      borderColor: "#2e263d1f",
      borderBottomWidth: "thin"
    },
    '& .formBodyPanel': {
      display: 'block',
      minHeight: '78%',
      // padding: '20px',
      // alignItems: 'center',
      '& .formColumn': {
        width: '100%',
        '& .formTitlePanel': {
          margin: '0',
          padding: '20px 20px 0',
          // fontFamily: "'__Inter_f4e166', '__Inter_Fallback_f4e166'",
          fontWeight: 500,
          fontSize: " 0.8125rem",
          lineHeight: 1.5556,
          color: "#2e263db3",
          display: "flex",
          '& .formTitle': {
            margin: '0',
            fontWeight: 500,
            fontSize: " 0.8125rem",
            lineHeight: 1.5556,
            color: "#2e263db3",
            display: "flex",
            '& p': {
              margin: '0',
            }
          }
        },
        '& .formGrid': {
          padding: '20px',
          position: 'relative',
          display: 'grid',
          // gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '20px 20px',
        }
      }
    },
    '& .fromBtnPanel': {
      display: 'flex',
      background: '#fff',
      zIndex: 9,
      alignItems: 'center',
      padding: '20px',
      borderTop: '1px solid #2e263d1f',
      position: "sticky",
      bottom: '0',
      '& .btnSmt': {
        background: '#8f5cff',
        padding: '12px 25px',
        border: 0,
        color: '#fff',
        fontSize: '14px',
        borderRadius: rd,
        fontWeight: 600,
      }
    }
  },
  fromBtnPanel: {
    display: 'flex',
    justifyContent: 'end',
    margin: '20px 0',
    '& .btnSmt': {
      background: '#8f5cff',
      padding: '12px 25px',
      border: 0,
      color: '#fff',
      fontSize: '14px',
      borderRadius: rd,
      fontWeight: 600,
      "&:hover": {
        background: '#8f5cff',
      }
    }
  },
  Tabs: {
    '& .MuiTabs-root': {
      marginBottom: '25px',
    },
    '& .MuiTabs-flexContainer': {
      gap: '40px',
      '& .Mui-selected': {
        color: '#1c252e',
        fontWeight: 600,
      },
      '& button': {
        color: '#637381',
        padding: "0px",
        textDecoration: 'none',
        fontFamily: '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
        fontSize: '0.875rem',
        textTransform: 'unset',
        maxWidth: '360px',
        minHeight: '48px',
      }
    },
    '& .MuiTabs-indicator': {
      backgroundColor: '#1c252e',
      transition: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    },
    '& .tabContainer': {
      background: '#fff',
      padding: '24px',
      borderRadius: rd,
    }
  },
  main: {
    background: '#fff',
    padding: '24px',
    borderRadius: rd,
    width: '100%',
  },
  flowHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    '& h4': {
      fontSize: '1.5rem',
      fontFamily: '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      fontWeight: 700,
      margin: '0',
    },
    '& button': {
      padding: "6px 12px",
      border: "none",
      background: bttnColor,
      color: "#fff",
      borderRadius: rd,
      fontFamily:
        '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      cursor: "pointer",
      verticalAlign: "middle"
    }
  },
  status: {
    height: "24px",
    minWidth: "24px",
    lineHeight: 0,
    cursor: "default",
    WebkitBoxAlign: "center",
    alignItems: "center",
    display: "inline-flex",
    WebkitBoxPack: "center",
    justifyContent: "center",
    fontSize: "0.75rem",
    fontWeight: 700,
    whiteSpace: "nowrap",
    padding: "0px 6px",
    borderRadius: rd, transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)"
  },
  tableContainer: {
    background: '#fff',
    borderRadius: rd, boxShadow: 'rgba(145, 158, 171, 0.16) 0px 1px 2px 0px',
    zIndex: 0,
    transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    overflow: 'hidden',
    '& .filterSection': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px',
      gap: '20px',
      '& .filterRow': {
        display: 'flex',
        gap: '20px',
        '& .serachBox': {
          borderColor: 'rgba(145 158 171 / 0.2)',
          width: '100%',
          maxWidth: '544px',
          minWidth: '544px',
          outline: 0,
          '& .MuiInputBase-root': {
            borderRadius: rd, '& .MuiInputBase-input': {
              padding: '12px 14px',
            }
          },
          '& .Mui-focused': {
            color: '#000', // Change the color of the label when focused
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#000',
            }
          }
        }
      }
    },
    '& .MuiTable-root': {
      '& .MuiTableHead-root': {
        backgroundColor: '#f4f6f8',
      },
      '& .MuiTableBody-root': {
        '& .Mui-selected': {
          backgroundColor: colr_3,
        },
        '& .MuiTableCell-root': {
          '& .MuiCheckbox-root.Mui-checked': {
            color: colr
          }
        },
        '& .notFound': {
          '& .MuiTableCell-root': {
            fontFamily:
              '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
            fontWeight: 600,
            fontSize: "1.0625rem",
            color: "#919eab",
            textAlign: "center"
          }
        }
      },
      '& .selectedRow': {
        backgroundColor: colr_4,
        '& .MuiTableCell-root': {
          color: colr,
          '& .MuiSvgIcon-root': {
            color: colr,
          }
        }
      },
    }
  },
  bttnSelect: {
    '& button': {
      fontWeight: 600,
      gap: "5px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 10px",
      fontSize: "14px",
      border: "0px",
      background: 'transparent',
      borderRadius: rd,
      '&:hover': {
        backgroundColor: '#919eab14'
      }
    },
  },
  menuList: {
    '& .MuiPaper-root': {
      color: "#1C252E",
      maxHeight: "calc(100% - 50%)",
      display: "flex",
      backdropFilter: "blur(20px)",
      backgroundColor: "#fff",
      backgroundSize: "50%, 50%",
      boxShadow:
        "rgba(145, 158, 171, 0.24) 0px 0px 2px 0px, rgba(145, 158, 171, 0.24) -20px 20px 40px -4px",
      transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)",
      overflow: "auto",
      backgroundPosition: "right top, left bottom",
      padding: "0px",
      borderRadius: rd,
      '& .MuiFormControlLabel-root': {
        marginBottom: 0,
        '& .Mui-checked': {
          color: colr
        }
      },
      '& .MuiMenuItem-root': {
        padding: '0px 16px',
      }
    }
  },
  cards: {
    backgroundColor: '#fff',
    color: bttnColor,
    backgroundImage: 'none',
    position: 'relative',
    boxShadow: 'rgba(145, 158, 171, 0.16) 0px 1px 2px 0px',
    zIndex: 0,
    // display: 'flex',
    alignItems: 'center',
    transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    overflow: 'hidden',
    borderRadius: rd,
    padding: '24px',
    '& .title': {
      fontFamily: '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      fontWeight: '600',
      fontSize: '0.875rem',
      lineHeight: '1.57143',
    },
    '& .value': {
      marginTop: '12px',
      marginBottom: '8px',
      fontFamily: 'Barlow, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      fontWeight: '700',
      fontSize: '1.5rem',
      lineHeight: '1.5',
    }
  },
  breadcrumbs: {
    marginLeft: '24px',
    marginTop: '20px',
    '& .MuiBreadcrumbs-root': {
      margin: "0px",
      fontFamily:
        '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      fontWeight: 400,
      fontSize: "1rem",
      lineHeight: 1.5,
      color: "#637381",
      "& .MuiBreadcrumbs-ol": {
        gap: '4px 16px',
        '& .MuiBreadcrumbs-li': {
          "& .last-li": {
            color: '#919eab'
          },
        },
        '& .MuiBreadcrumbs-li > *': {
          fontFamily:
            '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: 500,
          fontSize: "0.875rem",
          lineHeight: 1.57143,
          color: '#1c252e'
        }
      }
    }

  },
  GoNow: {
    width: "100%",
    height: "100%",
    '& img': {
      borderRadius: rd,
      width: "100%",
      height: "100%"
    }
  },
  loginPage: {
    '& .leftSide': {
      backgroundColor: '#f5f5f5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      '& .MuiBox-root': {
        '& .MuiTypography-root.MuiTypography-h4': {
          margin: "0px",
          fontFamily:
            'Barlow, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: 700,
          fontSize: "1.5rem",
          lineHeight: 1.5,
          textAlign: "center"
        },
        '& .MuiTypography-root.MuiTypography-subtitle1': {
          margin: "16px 0px 0px",
          fontFamily:
            '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: 400,
          fontSize: "1rem",
          lineHeight: 1.5,
          color: "#637381",
          textAlign: "center"
        }
      }
    },
    '& .rightSide': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      '& .MuiBox-root': {
        '& .MuiTypography-root.MuiTypography-h5': {
          margin: "0 0 12px 0",
          fontFamily:
            'Barlow, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: 700,
          fontSize: "1.25rem",
          lineHeight: 1.5,
        },
        '& .MuiTypography-root.MuiTypography-subtitle1': {
          margin: "0 0 40px 0;",
          fontFamily:
            '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: 400,
          fontSize: "0.875rem",
          lineHeight: 1.57143,
          color: "#637381"
        },
        '& .MuiTypography-root a': {
          margin: "0px",
          fontFamily:
            '"Public Sans Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          fontWeight: 600,
          fontSize: "0.875rem",
          lineHeight: 1.57143,
          color: colr,
          textDecoration: "none",
          cursor: 'pointer'
        },
        '& .MuiPaper-root': {
          marginBottom: '24px'
        }
      }
    }
  }
}));
export default useStyles;
