import { Button, Stack, Typography, useTheme } from "@mui/material";
import { api, useGetProjectQuery } from "features/api/apiSlice.ts";
import React, { Children, useState } from "react";
import { LoadingBox } from "./BlueLine/BlueLineMain";
import { offWhite } from "./BlueLine/components/Colors";
import { ProjectInfoDrawer } from "./BlueLine/ProjectInfoDrawer";

export default function ProjectContainer({ children }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const { data, isLoading, isError, error } =
    api.endpoints.getProject.useQueryState(undefined, {
      selectFromResult: ({ data, isLoading, isError, error }) => ({
        data,
        isLoading,
        isError,
        error,
      }),
    });

  return (
    <Stack sx={{ height: "100%", minHeight: "90dvh" }}>
      {isLoading ? (
        <div
          style={{
            alignContent: "center",
            width: "100%",
            height: "100%",
            margin: "auto",
          }}
        >
          <LoadingBox></LoadingBox>
        </div>
      ) : data && isError ? (
        <div>Error: {error}</div>
      ) : data && "status" in data && data.status === "error" ? (
        <div>Error: {"message" in data ? data.message : "unknown error"}</div>
      ) : (
        <div>
          <Stack
            sx={{
              backgroundColor: offWhite,
              p: 2,
              mb: 2,
              alignItems: "center",
            }}
          >
            <Stack sx={{ maxWidth: "1300px", width: "100%" }}>
              <Stack direction="row" sx={{ justifyContent: "center" }}>
                <Stack gap={1} direction={"row"}>
                  {/* <Box width={'36px'} height={'36px'}> 
                            
                          </Box> */}
                  <Button
                    disableFocusRipple
                    variant="text"
                    onClick={() => setOpen(true)}
                    sx={{
                      "&.Mui-focusVisible": {
                        borderRadius: "2px",
                        outline: `2px solid ${theme.palette.secondary.main}`,
                      },
                    }}
                  >
                    <Typography variant="h5" fontWeight={500} lineHeight={1.5}>
                      {data?.projectInfo?.title}
                    </Typography>
                  </Button>
                </Stack>
              </Stack>
            </Stack>
          </Stack>
          <div style={{ margin: "auto", paddingBottom: "16px" }}>
            <div
              className="justify-content-center"
              style={{ display: "flex", justifyContent: "center" }}
            >
              {children}
            </div>
          </div>
        </div>
      )}
      <ProjectInfoDrawer open={open} setOpen={setOpen}></ProjectInfoDrawer>
    </Stack>
  );
}
