import React, { useCallback, useState, useEffect } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  CircularProgress,
  Typography,
  Collapse,
  Breadcrumbs,
  Link,
  FormControlLabel,
} from "@mui/material";
import { Close, Folder, InsertDriveFile, ArrowBack } from "@mui/icons-material";
import { showSnackbar } from "features/api/snackbarActions";
import { useAppDispatch } from "app/hooks.ts";
import { selectProjectId } from "features/api/apiSlice.ts";
import { useUploadCyverseMetadataMutation, useUploadCyverseMetabarcodingMutation } from "features/api/purpleSlice.ts";

export default function CyverseUploadDialog({ onClose, fileNameRegex, fileTypeLimits, ...props }) {
  return (
    <DialogContainer onClose={onClose} fileNameRegex={fileNameRegex} fileTypeLimits={fileTypeLimits} {...props} />
  );
}

function DialogContainer({ onClose, fileNameRegex, fileTypeLimits, ...props }) {
  const dispatch = useAppDispatch();
  const pid = selectProjectId() || "";
  const [jwt, setJwt] = useState(null);
  const [username, setUsername] = useState("");
  const [path, setPath] = useState(null);
  const [entries, setEntries] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sharedOpen, setSharedOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [password, setPassword] = useState("");
  const [uploadCyverseMetabarcoding] = useUploadCyverseMetabarcodingMutation();
  const [uploadCyverseMetadata] = useUploadCyverseMetadataMutation();
  const initialLoadRef = React.useRef(true);

  // -------------------------
  // Storage helpers
  // -------------------------
  const saveToLocalStorage = (key, { value, expiresAt = null }) => {
    const payload = { value, expiresAt };
    localStorage.setItem(key, JSON.stringify(payload));
  };

  const getFromLocalStorage = (key) => {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    try {
      const { value, expiresAt } = JSON.parse(raw);
      if (expiresAt && new Date(expiresAt) <= new Date()) {
        localStorage.removeItem(key);
        return null;
      }
      return value;
    } catch {
      localStorage.removeItem(key);
      return null;
    }
  };

  // -------------------------
  // API functions
  // -------------------------
  async function loginAndStore(username, password) {
    const resp = await fetch("https://cyverse.tapis.io/v3/oauth2/tokens", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, grant_type: "password" }),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const accessObj = data?.result?.access_token;
    const idToken = accessObj?.access_token;
    const expiresAt = accessObj?.expires_at;

    const basicAuth = btoa(`${username}:${password}`);
    const terr = await fetch("https://de.cyverse.org/terrain/token/keycloak", {
      headers: { Authorization: `Basic ${basicAuth}` },
    });
    const terrData = await terr.json();
    const terrainToken = terrData?.access_token;

    saveToLocalStorage("cyverse_terrain_token", { value: terrainToken, expiresAt });
    saveToLocalStorage("cyverse_tapis_token", { value: idToken, expiresAt });
    saveToLocalStorage("cyverse_username", { value: username, expiresAt });
    return idToken;
  }

  async function listFiles(path, jwt) {
    const resp = await fetch(`https://cyverse.tapis.io/v3/files/ops/data.cyverse.org/${path}`, {
      headers: { "X-Tapis-Token": jwt },
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    return json.result ?? [];
  }

  // -------------------------
  // Actions
  // -------------------------
  const handleLogin = async () => {
    try {
      setLoading(true);
      const token = await loginAndStore(username, password);
      setJwt(token);
      setPath(`home/${username}`);
    } catch (err) {
      dispatch(showSnackbar(err.message || "Login failed", "error"));
    } finally {
      setLoading(false);
    }
  };

  const loadFiles = useCallback(async (targetPath) => {
    setSelectedFiles([]);
    try {
      setLoading(true);
      const tokenToUse = getFromLocalStorage("cyverse_tapis_token");
      if (!tokenToUse) {
          setJwt(null);
          setLoading(false);
          return;
      }

      const res = await listFiles(targetPath, tokenToUse);
      setEntries(res);
      setPath(targetPath);

      if (!(initialLoadRef.current)) {
        saveToLocalStorage("cyverse_last_path", { value: targetPath });
      }
      initialLoadRef.current = false;
    } catch (err) {
      dispatch(showSnackbar("Failed to load files", "error"));
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const goUp = () => {
    const parts = path.split("/");
    parts.pop();
    loadFiles(parts.join("/"));
  };

  const toggleSelect = (fileUrl) => {
    setSelectedFiles((prev) =>
      prev.includes(fileUrl)
        ? prev.filter((f) => f !== fileUrl)
        : [...prev, fileUrl]
    );
  };

  const handleSearchShared = async (e) => {
    e.preventDefault();
    const terrainToken = getFromLocalStorage("cyverse_terrain_token");
    const url = `https://de.cyverse.org/terrain/secured/user-info?username=${encodeURIComponent(searchQuery)}`;
    const resp = await fetch(url, { headers: { Authorization: `Bearer ${terrainToken}` } });
    if (!resp.ok) {
      dispatch(showSnackbar("User not found", "error"));
      return;
    }
    const info = await resp.json();
    const results = Object.values(info);
    if (results.length === 0) {
      dispatch(showSnackbar("User not found", "error"));
      return;
    }
    results.forEach(r => {
      r.username = encodeURIComponent(searchQuery);
    });
    setSearchResults(results);
  };
  const savedToken = getFromLocalStorage("cyverse_tapis_token");

  // -------------------------
  // Load initial token if available
  // -------------------------
  useEffect(() => {
    if (!savedToken) {
      setJwt(null);
    }
    if (!jwt) {
      const savedToken = getFromLocalStorage("cyverse_tapis_token");
      const savedUser = getFromLocalStorage("cyverse_username");
      if (savedToken && savedUser) {
        setJwt(savedToken);
        setUsername(savedUser);
        if (!path) setPath(`home/${savedUser}`);
      }
    }
  }, [savedToken, jwt, path]);

  // -------------------------
  // Load files when path changes
  // -------------------------
  useEffect(() => {
    if (jwt && path) loadFiles(path);
  }, [jwt, path, loadFiles]);

  // -------------------------
  // Breadcrumb generator
  // -------------------------
  const renderBreadcrumbs = () => {
    if (!path) return null;
    const parts = path.split("/");
    const crumbs = [];
    for (let i = 0; i < parts.length; i++) {
      const crumbPath = parts.slice(0, i + 1).join("/");
      if (i === 0) {
        crumbs.push(
          <Typography key={crumbPath} color="text.primary">
            {parts[i]}
          </Typography>
        );
      } else {
        crumbs.push(
          <Link
            key={crumbPath}
            component="button"
            underline="hover"
            onClick={() => loadFiles(crumbPath)}
            sx={{ cursor: "pointer" }}
          >
            {parts[i]}
          </Link>
        );
      }
    }
    return <Breadcrumbs separator="›">{crumbs}</Breadcrumbs>;
  };

  // -------------------------
  // Split entries
  // -------------------------
  const dirs = entries.filter((e) => e.type === "dir");
  const files = entries.filter((e) => e.type === "file" && fileNameRegex.test(e.name) && fileTypeLimits.includes(e.mimeType));
  const lastPath = getFromLocalStorage("cyverse_last_path");

  const allSelected = selectedFiles.length === files.length;

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(files.map((f) => f.url));
    }
  };

  const isMetadataUpload = fileTypeLimits.includes("text/tab-separated-values");

  // -------------------------
  // UI
  // -------------------------
  return (
    <Dialog {...props} fullWidth maxWidth="md" scroll="paper">
      <DialogTitle>
        CyVerse Browser
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", top: 8, right: 8 }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {!jwt ? (
          <Box
            display="flex"
            justifyContent="center"
          >
            <Box
              component="form"
              display="flex"
              flexDirection="column"
              gap={2}
              maxWidth={400}
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
            >
              <TextField
                label="Cyverse Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                name="cyverse-username"
                autoComplete="cyverse-username"
                fullWidth
              />
              <TextField
                label="Cyverse Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                name="cyverse-password"
                autoComplete="cyverse-password"
                fullWidth
              />
              <Button
                variant="contained"
                type="submit"
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : "Login"}
              </Button>
            </Box>
          </Box>
        ) : (
          <>
            <Box display="flex" gap={1} mb={2}>
              <Button
                onClick={() => {
                  setSharedOpen(false);
                  loadFiles(`home/${username}`);
                }}
              >
                My Files
              </Button>
              <Button
                onClick={() => {
                  setSharedOpen(false);
                  loadFiles("home/shared");
                }}
              >
                Shared
              </Button>
              <Button onClick={() => setSharedOpen((p) => !p)}>
                Shared with Me
              </Button>
              {path !== lastPath &&
                <Button
                  onClick={() => {
                    setSharedOpen(false);
                    if (lastPath) loadFiles(lastPath);
                    else dispatch(showSnackbar("No previous location", "info"));
                  }}
                >
                  Last Location
                </Button>
              }
            </Box>

            <Collapse in={sharedOpen}>
              <Box component="form" onSubmit={handleSearchShared} display="flex" gap={2} mb={2}>
                <TextField
                  label="Search by username"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  fullWidth
                />
                <Button type="submit" variant="contained">Search</Button>
              </Box>
              <List dense>
                {searchResults.map((user) => (
                  <ListItemButton
                    key={user.username}
                    onClick={() => {
                      setSharedOpen(false);
                      loadFiles(`home/${user.username}`);
                    }}
                  >
                    <ListItemText
                      primary={`${user.first_name} ${user.last_name}`}
                      secondary={user.email}
                    />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>

            <Box sx={{ mb: 1 }}>{renderBreadcrumbs()}</Box>

            {loading ? (
              <CircularProgress />
            ) : (
              <Box display="flex" gap={4}>
                {/* Left: Folders */}
                <Box flex={1}>
                  <Typography variant="subtitle2">Folders</Typography>
                  <List dense>
                    {path &&
                      path !== "home/shared" &&
                      path.split("/").length > 2 && (
                        <ListItemButton onClick={goUp}>
                          <ListItemIcon>
                            <ArrowBack />
                          </ListItemIcon>
                          <ListItemText primary=".." />
                        </ListItemButton>
                      )}
                    {dirs.map((entry) => (
                      <ListItemButton
                        key={entry.url}
                        onClick={() =>
                          loadFiles(
                            entry.url.replace("tapis://data.cyverse.org/", "")
                          )
                        }
                      >
                        <ListItemIcon>
                          <Folder />
                        </ListItemIcon>
                        <ListItemText
                          primary={entry.url.split("/").pop()}
                          sx={{ userSelect: "none" }}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </Box>

                {/* Right: Files */}
                <Box flex={1}>
                  <Typography variant="subtitle2">Files</Typography>
                  {files.length > 0 &&
                    <>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={allSelected}
                            indeterminate={
                              selectedFiles.length > 0 && !allSelected
                            }
                            onChange={toggleSelectAll}
                          />
                        }
                        label="Select All"
                      />
                      <List dense>
                        {files.map((entry) => {
                          const isChecked = selectedFiles.includes(entry.url);
                          return (
                            <ListItem
                              key={entry.url}
                              disablePadding
                            >
                              <ListItemButton
                                onClick={() => toggleSelect(entry.url)}
                              >
                                <ListItemIcon>
                                  <InsertDriveFile />
                                </ListItemIcon>
                                <ListItemText primary={entry.url.split("/").pop()} />
                                <Checkbox
                                  edge="end"
                                  checked={isChecked}
                                  tabIndex={-1}
                                  disableRipple
                                />
                              </ListItemButton>
                            </ListItem>
                          );
                        })}
                      </List>
                    </>
                  }
                  {files.length === 0 &&
                    <Typography sx={{ pt: 1 }}>Choose a {dirs.length === 0 && 'different '}folder</Typography>
                  }
                </Box>
              </Box>
            )}
          </>
        )}
      </DialogContent>

      <DialogActions>
        {loading ? <CircularProgress size={24} /> :
        <Button
          variant="contained"
          disabled={selectedFiles.length === 0}
          onClick={async () => {
            setLoading(true);
            const resp = isMetadataUpload ? await uploadCyverseMetadata({ username: username, jwt: jwt, selectedFiles: selectedFiles, pid: pid }) : await uploadCyverseMetabarcoding({ username: username, jwt: jwt, selectedFiles: selectedFiles, pid: pid });
            setLoading(false);
            if (resp?.error) {
                dispatch(showSnackbar(resp?.error?.data?.error || "Failed to upload files.", "error"));
            } else {
                const count = resp?.data?.created_files?.length;
                const fileText = count === undefined ? 'Some' : count;
                const message = `${fileText} file${count === 1 ? '' : 's'} successfully uploaded.`;
                dispatch(showSnackbar(message, "success"));
            }
          }}
        >
          Add to Project
        </Button>}
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
