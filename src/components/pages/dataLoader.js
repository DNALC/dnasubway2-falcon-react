//import { fixup, getCSRF } from "./FetchData";
import { getData, postData } from "./FetchData";

async function fetchProjects(props){
    const result = await getData("user_projects");
    
    return result.projects;
}
async function fetchSeqs(props){
    const result=await getData("get_sequence_repository_datafiles");
    return result.sequence_repository_datafiles;
    
}
async function fetchProfile(props){
    const result = await getData("profile");
    return result
}
async function fetchProjectData(pid) {
    const result = await getData("project_info", { pid: pid });
    return result;
}
export async function postAction({request}){
    // const fixedURL = fixup("toggle_sequence_repository");
    // const csrfToken = await getCSRF();
    let formData=await request.formData();
    let id=formData.get('save-sequence')
    
    // console.log(id);
    
    // let id=formData.get("datafile_id");
    let result= await postData("toggle_sequence_repository", {"datafile_id": id})
    return result;
}
/*async function getPID(){
    const searchParams = new URLSearchParams(document.location.search);
     const pid = searchParams.get("pid");
     return pid

}
async function postNewName(){
    
}*/
export async function dataLoader({params, request}){
   const url = new URL(request.url);
   const searchParams = url.searchParams;
   const pid = searchParams.get("pid");
   const result=await fetchProjectData(pid)
   return result;
};



export async function userProjectsLoader({params}){
    const result=await fetchProjects()
    return result;
};

export async function userProfileLoader({params}){
    const result=await fetchProfile()
    return result;
         
}
export async function userSeqsLoader({params}){
    const result=await fetchSeqs()
    return result;
}
export async function overviewLoader({params}) {
    const [projects, sequences]=await Promise.all([
       fetchProjects(),
       fetchSeqs()
    ]);
    return ({projects, sequences})
    
}
