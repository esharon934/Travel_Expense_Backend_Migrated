var main_data = {
  "sum": [
    {
      "name": "total",
      "number": 46
    },
    {
      "name": "async_xsjs",
      "number": 7,
      "detail": {
        ".xsjs": 5,
        ".xsodata": 1,
        ".xshttpdest": 1
      }
    },
    {
      "name": "db",
      "number": 29,
      "detail": {
        ".hdbschema": 1,
        ".csv": 5,
        ".hdbti": 5,
        ".hdbprocedure": 4,
        ".hdbrole": 3,
        ".hdbsequence": 4,
        ".hdbtable": 5,
        ".hdbstructure": 1,
        ".hdbview": 1
      }
    },
    {
      "name": "todo",
      "number": 1,
      "detail": {
        ".xsaccess": 1
      }
    },
    {
      "name": "delete",
      "number": 2,
      "detail": {
        ".xsapp": 1,
        ".xsprivileges": 1
      }
    },
    {
      "name": "unknown",
      "detail": {
        ".md": 1,
        ".hdbcalculationview": 1,
        ".hdbindex": 2,
        ".hdbconstraint": 3
      },
      "number": 7
    }
  ],
  "errors": {
    "number": 0,
    "list": []
  },
  "warnings": {
    "number": 23,
    "list": [
      {
        "type": "WARNING",
        "message": [
          "Unknown file type. Migrate the file manually if necessary."
        ],
        "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
        "category": "TODO",
        "id": "TODO_4",
        "file": "migration/orig-src/travelexpense_backend/README.md"
      },
      {
        "type": "WARNING",
        "message": [
          "Unknown file type. Migrate the file manually if necessary."
        ],
        "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
        "category": "TODO",
        "id": "TODO_4",
        "file": "migration/orig-src/travelexpense_backend/db/calculationviews/CV_ExpenseSummaryByDept.hdbcalculationview"
      },
      {
        "type": "WARNING",
        "message": [
          "Unknown file type. Migrate the file manually if necessary."
        ],
        "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
        "category": "TODO",
        "id": "TODO_4",
        "file": "migration/orig-src/travelexpense_backend/db/indices/ExpenseClaimStatusIndex.hdbindex"
      },
      {
        "type": "WARNING",
        "message": [
          "Unknown file type. Migrate the file manually if necessary."
        ],
        "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
        "category": "TODO",
        "id": "TODO_4",
        "file": "migration/orig-src/travelexpense_backend/db/indices/TravelRequestStatusIndex.hdbindex"
      },
      {
        "type": "WARNING",
        "message": [
          "Unknown file type. Migrate the file manually if necessary."
        ],
        "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
        "category": "TODO",
        "id": "TODO_4",
        "file": "migration/orig-src/travelexpense_backend/db/tables/ApprovalLog_TravelRequest.hdbconstraint"
      },
      {
        "type": "WARNING",
        "message": [
          "Unknown file type. Migrate the file manually if necessary."
        ],
        "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
        "category": "TODO",
        "id": "TODO_4",
        "file": "migration/orig-src/travelexpense_backend/db/tables/ExpenseClaim_TravelRequest.hdbconstraint"
      },
      {
        "type": "WARNING",
        "message": [
          "Unknown file type. Migrate the file manually if necessary."
        ],
        "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
        "category": "TODO",
        "id": "TODO_4",
        "file": "migration/orig-src/travelexpense_backend/db/tables/TravelRequest_Employee.hdbconstraint"
      },
      {
        "type": "WARNING",
        "message": [
          "The behavior of distinction of empty and null values has changed."
        ],
        "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
        "category": "HDI",
        "id": "HDI_8",
        "file": "migration/orig-src/travelexpense_backend/db/data/ApprovalLog.hdbti"
      },
      {
        "type": "WARNING",
        "message": [
          "The behavior of distinction of empty and null values has changed."
        ],
        "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
        "category": "HDI",
        "id": "HDI_8",
        "file": "migration/orig-src/travelexpense_backend/db/data/Employee.hdbti"
      },
      {
        "type": "WARNING",
        "message": [
          "The behavior of distinction of empty and null values has changed."
        ],
        "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
        "category": "HDI",
        "id": "HDI_8",
        "file": "migration/orig-src/travelexpense_backend/db/data/ExpenseClaim.hdbti"
      },
      {
        "type": "WARNING",
        "message": [
          "The behavior of distinction of empty and null values has changed."
        ],
        "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
        "category": "HDI",
        "id": "HDI_8",
        "file": "migration/orig-src/travelexpense_backend/db/data/ExpensePolicy.hdbti"
      },
      {
        "type": "WARNING",
        "message": [
          "The behavior of distinction of empty and null values has changed."
        ],
        "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
        "category": "HDI",
        "id": "HDI_8",
        "file": "migration/orig-src/travelexpense_backend/db/data/TravelRequest.hdbti"
      },
      {
        "type": "WARNING",
        "message": [
          "CORS is currently not supported by configuration."
        ],
        "description": "It is currently not possible to configure CORS centrally with XS Advanced. You have to manually set the required headers in each response involved.",
        "category": "SECURITY",
        "id": "SECURITY_14",
        "file": "migration/orig-src/travelexpense_backend/services/.xsaccess"
      },
      {
        "type": "WARNING",
        "message": [
          "Features in xsaccess can only be partially migrated to new XS Advanced security concept (xsjs/xs-app.json). Check the migration guide for further detail."
        ],
        "description": "For more information, see the Security Migration Guide",
        "category": "SECURITY",
        "id": "SECURITY_2",
        "file": "migration/orig-src/travelexpense_backend/services/.xsaccess"
      },
      {
        "type": "WARNING",
        "message": [
          "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/expenseapproval.xsjs",
        "loc": [
          {
            "start": {
              "line": 23,
              "column": 15
            },
            "end": {
              "line": 23,
              "column": 35
            }
          }
        ],
        "category": "SECURITY",
        "id": "SECURITY_4",
        "mid": 29
      },
      {
        "type": "WARNING",
        "message": [
          "Database connection found.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/expenseapproval.xsjs",
        "loc": [
          {
            "start": {
              "line": 23,
              "column": 15
            },
            "end": {
              "line": 23,
              "column": 35
            }
          }
        ],
        "category": "XSJS",
        "id": "XSJS_9",
        "mid": 31
      },
      {
        "type": "WARNING",
        "message": [
          "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/overlimitexpenses.xsjs",
        "loc": [
          {
            "start": {
              "line": 4,
              "column": 15
            },
            "end": {
              "line": 4,
              "column": 35
            }
          }
        ],
        "category": "SECURITY",
        "id": "SECURITY_4",
        "mid": 29
      },
      {
        "type": "WARNING",
        "message": [
          "Database connection found.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/overlimitexpenses.xsjs",
        "loc": [
          {
            "start": {
              "line": 4,
              "column": 15
            },
            "end": {
              "line": 4,
              "column": 35
            }
          }
        ],
        "category": "XSJS",
        "id": "XSJS_9",
        "mid": 31
      },
      {
        "type": "WARNING",
        "message": [
          "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs",
        "loc": [
          {
            "start": {
              "line": 57,
              "column": 15
            },
            "end": {
              "line": 57,
              "column": 35
            }
          }
        ],
        "category": "SECURITY",
        "id": "SECURITY_4",
        "mid": 29
      },
      {
        "type": "WARNING",
        "message": [
          "Database connection found.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs",
        "loc": [
          {
            "start": {
              "line": 57,
              "column": 15
            },
            "end": {
              "line": 57,
              "column": 35
            }
          }
        ],
        "category": "XSJS",
        "id": "XSJS_9",
        "mid": 31
      },
      {
        "type": "WARNING",
        "message": [
          "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs",
        "loc": [
          {
            "start": {
              "line": 22,
              "column": 15
            },
            "end": {
              "line": 22,
              "column": 35
            }
          }
        ],
        "category": "SECURITY",
        "id": "SECURITY_4",
        "mid": 29
      },
      {
        "type": "WARNING",
        "message": [
          "Database connection found.",
          "$.db.getConnection"
        ],
        "file": "async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs",
        "loc": [
          {
            "start": {
              "line": 22,
              "column": 15
            },
            "end": {
              "line": 22,
              "column": 35
            }
          }
        ],
        "category": "XSJS",
        "id": "XSJS_9",
        "mid": 31
      },
      {
        "type": "WARNING",
        "message": [
          "Application does not have any role or privileges defined."
        ],
        "category": "SECURITY",
        "id": "SECURITY_1",
        "file": ""
      }
    ]
  },
  "infos": {
    "number": 6,
    "list": [
      {
        "type": "INFO",
        "message": [
          "The {0} file is no longer needed in XS Advanced projects.",
          ".xsapp"
        ],
        "description": "The object type has not been migrated and is no longer relevant for XS Advanced projects. There is no loss of functionality.",
        "category": "DELETE",
        "id": "DELETE_1",
        "file": "migration/orig-src/travelexpense_backend/.xsapp"
      },
      {
        "type": "INFO",
        "message": [
          "The application privileges have been migrated to scopes in xs-security.json. Check the migration guide for further details."
        ],
        "description": "Scope names are like the application privilege names, except that colons and double colons have been replaced by dots and the scope name has been prefixed by \"$XSAPPNAME\".",
        "category": "SECURITY",
        "id": "SECURITY_7",
        "file": "migration/orig-src/travelexpense_backend/.xsprivileges"
      },
      {
        "type": "INFO",
        "message": [
          "The {0} file is no longer needed in XS Advanced projects.",
          ".hdbschema"
        ],
        "description": "The object type has not been migrated and is no longer relevant for XS Advanced projects. There is no loss of functionality.",
        "category": "DELETE",
        "id": "DELETE_1",
        "file": "migration/orig-src/travelexpense_backend/db/travelexpense.hdbschema"
      },
      {
        "type": "INFO",
        "container": "xsjs",
        "message": [
          "The application schema {0} was used in xsjs or xsjslib file and has been removed.",
          "TRAVELEXPENSE"
        ],
        "description": "Direct schema references are not supported in XS Advanced. The schema reference has been removed.",
        "category": "XSJS",
        "id": "XSJS_11",
        "file": "async_xsjs/lib/travelexpense_backend/services/expenseapproval.xsjs",
        "loc": [
          {
            "start": {
              "line": 31,
              "column": 12
            },
            "end": {
              "line": 31,
              "column": 111
            }
          }
        ]
      },
      {
        "type": "INFO",
        "container": "xsjs",
        "message": [
          "The application schema {0} was used in xsjs or xsjslib file and has been removed.",
          "TRAVELEXPENSE"
        ],
        "description": "Direct schema references are not supported in XS Advanced. The schema reference has been removed.",
        "category": "XSJS",
        "id": "XSJS_11",
        "file": "async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs",
        "loc": [
          {
            "start": {
              "line": 62,
              "column": 12
            },
            "end": {
              "line": 62,
              "column": 99
            }
          }
        ]
      },
      {
        "type": "INFO",
        "container": "xsjs",
        "message": [
          "The application schema {0} was used in xsjs or xsjslib file and has been removed.",
          "TRAVELEXPENSE"
        ],
        "description": "Direct schema references are not supported in XS Advanced. The schema reference has been removed.",
        "category": "XSJS",
        "id": "XSJS_11",
        "file": "async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs",
        "loc": [
          {
            "start": {
              "line": 28,
              "column": 12
            },
            "end": {
              "line": 28,
              "column": 113
            }
          },
          {
            "start": {
              "line": 41,
              "column": 12
            },
            "end": {
              "line": 41,
              "column": 129
            }
          }
        ]
      }
    ]
  },
  "hdbIndexConversionMsgs": [],
  "srvCheck": true,
  "steps": [
    {
      "priority": 4,
      "always-shown": true,
      "name": "Migration of Security Concept Required",
      "desc": "The security concept has changed with XS Advanced and is incompatible with XS Classic. Manual migration steps are required in order to complete the migration of this application to XS Advanced. <br>For information about the XS Advanced security concept read the XS Advanced Migration Guide.",
      "link": {
        "info": "description",
        "url": "undefined#security"
      },
      "messages": {
        "WARNING": [
          {
            "type": "WARNING",
            "message": [
              "CORS is currently not supported by configuration."
            ],
            "description": "It is currently not possible to configure CORS centrally with XS Advanced. You have to manually set the required headers in each response involved.",
            "category": "SECURITY",
            "id": "SECURITY_14",
            "file": "migration/orig-src/travelexpense_backend/services/.xsaccess"
          },
          {
            "type": "WARNING",
            "message": [
              "Features in xsaccess can only be partially migrated to new XS Advanced security concept (xsjs/xs-app.json). Check the migration guide for further detail."
            ],
            "description": "For more information, see the Security Migration Guide",
            "category": "SECURITY",
            "id": "SECURITY_2",
            "file": "migration/orig-src/travelexpense_backend/services/.xsaccess"
          },
          {
            "type": "WARNING",
            "message": [
              "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/expenseapproval.xsjs",
            "loc": [
              {
                "start": {
                  "line": 23,
                  "column": 15
                },
                "end": {
                  "line": 23,
                  "column": 35
                }
              }
            ],
            "category": "SECURITY",
            "id": "SECURITY_4",
            "mid": 29
          },
          {
            "type": "WARNING",
            "message": [
              "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/overlimitexpenses.xsjs",
            "loc": [
              {
                "start": {
                  "line": 4,
                  "column": 15
                },
                "end": {
                  "line": 4,
                  "column": 35
                }
              }
            ],
            "category": "SECURITY",
            "id": "SECURITY_4",
            "mid": 29
          },
          {
            "type": "WARNING",
            "message": [
              "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs",
            "loc": [
              {
                "start": {
                  "line": 57,
                  "column": 15
                },
                "end": {
                  "line": 57,
                  "column": 35
                }
              }
            ],
            "category": "SECURITY",
            "id": "SECURITY_4",
            "mid": 29
          },
          {
            "type": "WARNING",
            "message": [
              "The role access privileges need to be checked when using {0}. Check the migration guide for further detail.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs",
            "loc": [
              {
                "start": {
                  "line": 22,
                  "column": 15
                },
                "end": {
                  "line": 22,
                  "column": 35
                }
              }
            ],
            "category": "SECURITY",
            "id": "SECURITY_4",
            "mid": 29
          },
          {
            "type": "WARNING",
            "message": [
              "Application does not have any role or privileges defined."
            ],
            "category": "SECURITY",
            "id": "SECURITY_1",
            "file": ""
          }
        ],
        "INFO": [
          {
            "type": "INFO",
            "message": [
              "The application privileges have been migrated to scopes in xs-security.json. Check the migration guide for further details."
            ],
            "description": "Scope names are like the application privilege names, except that colons and double colons have been replaced by dots and the scope name has been prefixed by \"$XSAPPNAME\".",
            "category": "SECURITY",
            "id": "SECURITY_7",
            "file": "migration/orig-src/travelexpense_backend/.xsprivileges"
          }
        ]
      },
      "list": [
        {
          "text": "WARNING",
          "value": 7
        },
        {
          "text": "INFO",
          "value": 1
        }
      ]
    },
    {
      "priority": 6,
      "name": "Database Artifacts",
      "desc": "Migration of database artifacts has raised the following messages.",
      "link": {
        "info": "description",
        "url": "undefined#database-artifacts"
      },
      "messages": {
        "WARNING": [
          {
            "type": "WARNING",
            "message": [
              "The behavior of distinction of empty and null values has changed."
            ],
            "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
            "category": "HDI",
            "id": "HDI_8",
            "file": "migration/orig-src/travelexpense_backend/db/data/ApprovalLog.hdbti"
          },
          {
            "type": "WARNING",
            "message": [
              "The behavior of distinction of empty and null values has changed."
            ],
            "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
            "category": "HDI",
            "id": "HDI_8",
            "file": "migration/orig-src/travelexpense_backend/db/data/Employee.hdbti"
          },
          {
            "type": "WARNING",
            "message": [
              "The behavior of distinction of empty and null values has changed."
            ],
            "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
            "category": "HDI",
            "id": "HDI_8",
            "file": "migration/orig-src/travelexpense_backend/db/data/ExpenseClaim.hdbti"
          },
          {
            "type": "WARNING",
            "message": [
              "The behavior of distinction of empty and null values has changed."
            ],
            "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
            "category": "HDI",
            "id": "HDI_8",
            "file": "migration/orig-src/travelexpense_backend/db/data/ExpensePolicy.hdbti"
          },
          {
            "type": "WARNING",
            "message": [
              "The behavior of distinction of empty and null values has changed."
            ],
            "description": "The default behavior of HDI equals the hdbti setting distinguishEmptyFromNull=true. The processed hdbti file did not specify this setting or set it to false. This could now lead to different behavior of the generated hdbtabledata file if your CSV files contain two subsequent delimEnclosing characters (as specified in your .hdbti or double quotes by default). HDI will now interpret this as an empty string value instead of null. If this is OK for you, you can ignore this warning. If not, please check your CSV files for such cases and remove the delimiters from values that should be interpreted as null.",
            "category": "HDI",
            "id": "HDI_8",
            "file": "migration/orig-src/travelexpense_backend/db/data/TravelRequest.hdbti"
          }
        ]
      },
      "list": [
        {
          "text": "WARNING",
          "value": 5
        }
      ]
    },
    {
      "priority": 7,
      "name": "XSJS Migration Required",
      "desc": "Statements in xsjs and xsjslib JavaScript files have been found that need to be migrated manually. Additionally, we use the async-migrator to migrate xsjs to async-xsjs. Please check the async-migration tab for more details.",
      "link": {
        "info": "description",
        "url": "undefined#xsjs"
      },
      "messages": {
        "WARNING": [
          {
            "type": "WARNING",
            "message": [
              "Database connection found.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/expenseapproval.xsjs",
            "loc": [
              {
                "start": {
                  "line": 23,
                  "column": 15
                },
                "end": {
                  "line": 23,
                  "column": 35
                }
              }
            ],
            "category": "XSJS",
            "id": "XSJS_9",
            "mid": 31
          },
          {
            "type": "WARNING",
            "message": [
              "Database connection found.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/overlimitexpenses.xsjs",
            "loc": [
              {
                "start": {
                  "line": 4,
                  "column": 15
                },
                "end": {
                  "line": 4,
                  "column": 35
                }
              }
            ],
            "category": "XSJS",
            "id": "XSJS_9",
            "mid": 31
          },
          {
            "type": "WARNING",
            "message": [
              "Database connection found.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs",
            "loc": [
              {
                "start": {
                  "line": 57,
                  "column": 15
                },
                "end": {
                  "line": 57,
                  "column": 35
                }
              }
            ],
            "category": "XSJS",
            "id": "XSJS_9",
            "mid": 31
          },
          {
            "type": "WARNING",
            "message": [
              "Database connection found.",
              "$.db.getConnection"
            ],
            "file": "async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs",
            "loc": [
              {
                "start": {
                  "line": 22,
                  "column": 15
                },
                "end": {
                  "line": 22,
                  "column": 35
                }
              }
            ],
            "category": "XSJS",
            "id": "XSJS_9",
            "mid": 31
          }
        ],
        "INFO": [
          {
            "type": "INFO",
            "container": "xsjs",
            "message": [
              "The application schema {0} was used in xsjs or xsjslib file and has been removed.",
              "TRAVELEXPENSE"
            ],
            "description": "Direct schema references are not supported in XS Advanced. The schema reference has been removed.",
            "category": "XSJS",
            "id": "XSJS_11",
            "file": "async_xsjs/lib/travelexpense_backend/services/expenseapproval.xsjs",
            "loc": [
              {
                "start": {
                  "line": 31,
                  "column": 12
                },
                "end": {
                  "line": 31,
                  "column": 111
                }
              }
            ]
          },
          {
            "type": "INFO",
            "container": "xsjs",
            "message": [
              "The application schema {0} was used in xsjs or xsjslib file and has been removed.",
              "TRAVELEXPENSE"
            ],
            "description": "Direct schema references are not supported in XS Advanced. The schema reference has been removed.",
            "category": "XSJS",
            "id": "XSJS_11",
            "file": "async_xsjs/lib/travelexpense_backend/services/submitrequest.xsjs",
            "loc": [
              {
                "start": {
                  "line": 62,
                  "column": 12
                },
                "end": {
                  "line": 62,
                  "column": 99
                }
              }
            ]
          },
          {
            "type": "INFO",
            "container": "xsjs",
            "message": [
              "The application schema {0} was used in xsjs or xsjslib file and has been removed.",
              "TRAVELEXPENSE"
            ],
            "description": "Direct schema references are not supported in XS Advanced. The schema reference has been removed.",
            "category": "XSJS",
            "id": "XSJS_11",
            "file": "async_xsjs/lib/travelexpense_backend/services/travelapproval.xsjs",
            "loc": [
              {
                "start": {
                  "line": 28,
                  "column": 12
                },
                "end": {
                  "line": 28,
                  "column": 113
                }
              },
              {
                "start": {
                  "line": 41,
                  "column": 12
                },
                "end": {
                  "line": 41,
                  "column": 129
                }
              }
            ]
          }
        ]
      },
      "list": [
        {
          "text": "WARNING",
          "value": 4
        },
        {
          "text": "INFO",
          "value": 3
        }
      ]
    },
    {
      "priority": 9,
      "name": "Unknown File Types or File Content",
      "desc": "The XS migration assistant was not able to identify these file types. You must decide whether these objects are still relevant, and copy them into the appropriate module directory if needed.",
      "link": {
        "info": "description",
        "url": "undefined#todo"
      },
      "messages": {
        "WARNING": [
          {
            "type": "WARNING",
            "message": [
              "Unknown file type. Migrate the file manually if necessary."
            ],
            "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
            "category": "TODO",
            "id": "TODO_4",
            "file": "migration/orig-src/travelexpense_backend/README.md"
          },
          {
            "type": "WARNING",
            "message": [
              "Unknown file type. Migrate the file manually if necessary."
            ],
            "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
            "category": "TODO",
            "id": "TODO_4",
            "file": "migration/orig-src/travelexpense_backend/db/calculationviews/CV_ExpenseSummaryByDept.hdbcalculationview"
          },
          {
            "type": "WARNING",
            "message": [
              "Unknown file type. Migrate the file manually if necessary."
            ],
            "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
            "category": "TODO",
            "id": "TODO_4",
            "file": "migration/orig-src/travelexpense_backend/db/indices/ExpenseClaimStatusIndex.hdbindex"
          },
          {
            "type": "WARNING",
            "message": [
              "Unknown file type. Migrate the file manually if necessary."
            ],
            "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
            "category": "TODO",
            "id": "TODO_4",
            "file": "migration/orig-src/travelexpense_backend/db/indices/TravelRequestStatusIndex.hdbindex"
          },
          {
            "type": "WARNING",
            "message": [
              "Unknown file type. Migrate the file manually if necessary."
            ],
            "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
            "category": "TODO",
            "id": "TODO_4",
            "file": "migration/orig-src/travelexpense_backend/db/tables/ApprovalLog_TravelRequest.hdbconstraint"
          },
          {
            "type": "WARNING",
            "message": [
              "Unknown file type. Migrate the file manually if necessary."
            ],
            "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
            "category": "TODO",
            "id": "TODO_4",
            "file": "migration/orig-src/travelexpense_backend/db/tables/ExpenseClaim_TravelRequest.hdbconstraint"
          },
          {
            "type": "WARNING",
            "message": [
              "Unknown file type. Migrate the file manually if necessary."
            ],
            "description": "The migration assistant does not know the object type of this object. If this file is related to your application and still needed, copy it to the appropriate container (web or xsjs).",
            "category": "TODO",
            "id": "TODO_4",
            "file": "migration/orig-src/travelexpense_backend/db/tables/TravelRequest_Employee.hdbconstraint"
          }
        ]
      },
      "list": [
        {
          "text": "WARNING",
          "value": 7
        }
      ]
    },
    {
      "priority": 11,
      "name": "Objects Which Have Not Been Migrated",
      "desc": "The following objects have not been migrated because they are either not relevant anymore or have been successfully migrated to another object type.",
      "link": {
        "info": "description",
        "url": "undefined#delete"
      },
      "messages": {
        "INFO": [
          {
            "type": "INFO",
            "message": [
              "The {0} file is no longer needed in XS Advanced projects.",
              ".xsapp"
            ],
            "description": "The object type has not been migrated and is no longer relevant for XS Advanced projects. There is no loss of functionality.",
            "category": "DELETE",
            "id": "DELETE_1",
            "file": "migration/orig-src/travelexpense_backend/.xsapp"
          },
          {
            "type": "INFO",
            "message": [
              "The {0} file is no longer needed in XS Advanced projects.",
              ".hdbschema"
            ],
            "description": "The object type has not been migrated and is no longer relevant for XS Advanced projects. There is no loss of functionality.",
            "category": "DELETE",
            "id": "DELETE_1",
            "file": "migration/orig-src/travelexpense_backend/db/travelexpense.hdbschema"
          }
        ]
      },
      "list": [
        {
          "text": "INFO",
          "value": 2
        }
      ]
    }
  ],
  "task": {
    "dus": [
      {
        "name": "TRAVELEXPENSE_DU",
        "vendor": "sap.com",
        "version": "1.0.0"
      }
    ],
    "packages": [
      "travelexpense_backend",
      "travelexpense_backend.db",
      "travelexpense_backend.db.calculationviews",
      "travelexpense_backend.db.data",
      "travelexpense_backend.db.indices",
      "travelexpense_backend.db.procedures",
      "travelexpense_backend.db.roles",
      "travelexpense_backend.db.sequences",
      "travelexpense_backend.db.tables",
      "travelexpense_backend.db.tabletypes",
      "travelexpense_backend.db.views",
      "travelexpense_backend.services"
    ]
  },
  "project": {
    "name": "TRAVELEXPENSE_DU",
    "vendor": "sap.com",
    "version": "1.0.0",
    "description": ""
  },
  "cmdline": "--generate-manifests \"true\" --target-dir \"/home/user/projects/POC_Demo/Travel_Migration\" --xsc-compatibility-mode \"default\" --target-release \"HC-2022QRC4\"",
  "isoTime": "2026-07-27T06:06:22.851Z",
  "mig-tool-version": "3.0.5",
  "extension-version": "2.0.5",
  "async_data": "migrated file: expenseapproval.xsjs\nmigrated file: fetchDataProxy.xsjs\nmigrated file: overlimitexpenses.xsjs\nmigrated file: submitrequest.xsjs\nmigrated file: travelapproval.xsjs\nmigrated file: main.js\nhandleExpenseApproval has been made async\n\nforwardRequest has been made async\n\nhandleGet has been made async\n\nhandleSubmit has been made async\n\nhandleApproval has been made async\n\n",
  "async_warnings": [
    "SAP HANA XSJS applications are based on synchronous API. On the other hand, Node.js is an asynchronous runtime. Thus, for XSJS applications that run on Node.js there is a certain code incompatibility. The @sap/async-xsjs module fixes this incompatibility. The async-migrator is used to migrate the code from xsjs to async-xsjs.",
    "Please be aware of the following potential issues while utilizing the async-migrator for XSJS to async-xsjs code migrations:",
    "1. Although the async-migrator is used to migrate a JavaScript project source code to async-await model by replacing sync function calls to async/await statements, the migrator might sometimes miss adding an async/await keyword to a function defination/call. Therefore, developers should thoroughly review and test the converted code for any potential issues.",
    "2. In the async-migrator, the auto Escodegen option is used that automatically determines whether to use single or double quotes for string literals in the generated code. This might sometimes lead to error in the String manipulation functions. ",
    "3. Node 20 has been implemented. Consequently, it is critical to update all dependent node modules to versions compatible with Node 20. Any modules not supported must be replaced or removed to ensure optimal functionality."
  ],
  "cap_logs": [
    "SAP HANA native artifacts like 'hdbtable', 'hdbcalculationviews' , 'hdbview' and 'hdbfunctions' will not be read by CDS. To make these objects known to CDS, respective proxy files are created with certain limitations. For more information on this, please refer to the Cloud Application Programming (CAP) Model Documentation.",
    "These proxy entities are created under db folder with the tag Proxy_*.cds",
    "In calculation views unsupported data types date(), day(), time() and counter datatype ( Integer )  are converted into respective supported data types daydate(), daytime(), secondtime() and counter datatype ( BIGINT ) .",
    "As per the Cloud Application Programming (CAP) Model Documentation and SAP HANA Cloud documentation all data types are being converted into SAP HANA Cloud compliant.",
    "While transitioning to CDS, the migration process involves renaming tables. Consequently, all other SAP HANA artifacts that use these tables or views are also updated.",
    "Technical configuration of each entity and comments are converted into CAP compliant using @sql.append statement and doc comments /* */.",
    "Table type definitions are not supported in SAP HANA Cloud. Hence, during the migration, respective .hdbtabletype definitions are created.",
    "Service layer migration to CAP Node JS is complete. Please refer to this <a href='./service_layer_conversion_history.json' style='color:blue;' target='_blank' rel='noopener noreferrer'>file</a> for the summary of service layer migration."
  ],
  "capdata": [
    " Creating proxy CDS for cross container schema",
    " Following Artifacts are not currently supported '.hdbreptask'"
  ],
  "reportHdbtableFiles": [
    "ApprovalLog.hdbtable",
    "Employee.hdbtable",
    "ExpenseClaim.hdbtable",
    "ExpensePolicy.hdbtable",
    "TravelRequest.hdbtable"
  ],
  "reportCdsFiles": [
    "Proxy_Table.cds"
  ],
  "reportCalcCdsFiles": [],
  "reportHdbfunctionFiles": [],
  "runtimeVirtualTableDependentObjects": {},
  "reportHdbcdsToCdsFiles": [],
  "post_mig": [
    "Migration of DB Artifacts from XS to CAP is complete. However, please verify these steps post migration: ",
    "SQL syntax changes in procedure, ex: TRUNCATE statement has to be replaced with a DELETE FROM statement.",
    "Reptask and Replication artifacts need to be adjusted to make them CAP compliant.",
    "If Aliases are being used anywhere in the CDS files, please make sure that these are in uppercase.",
    "A folder named 'unsupported_feature' has been created by the extension to contain file extensions that are not supported in SAP HANA Cloud. The files in this folder need to be handled manually.",
    "Unsupported types and functions in calculation view ex: 'CE_FUNCTION', 'CACHE'  etc, please check the SAP HANA Cloud documentation",
    "Verify the cross container artifacts before deployment.",
    "Series entity is not supported in SAP HANA Cloud so they will be removed by the extension. Please check the Migration Documentation for more information.",
    "CDS Access Policy entity definition is not supported in CAP CDS.",
    "For hdbsynonym, hdbsynonymconfig and hdbrole files, please check target object parameters and role name before deployment.",
    "The Memory threshold parameter is not supported in SAP HANA Cloud and will be removed by the extension.",
    "Fulltext indexes are not supported in SAP HANA Cloud and have been removed.",
    "For hdbflowgraph, ensure that the expression content within the node tag is verified before deployment.",
    "For hdbvirtualtable, Please check the Sample Documentation for more information."
  ],
  "Ta": [],
  "Tm": [],
  "migration_path": "xsc-to-cap",
  "service_layer": "Yes",
  "system": {
    "host": "myvirtualhost",
    "port": "30915",
    "user": "POC_ADMIN",
    "sid": "I4T",
    "hana_version": "2.00.088.00.1760424921"
  }
};