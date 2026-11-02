import React, { useState } from "react";
import { HelpSection } from "../components/HelpSection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";
import { HelpOrderedList } from "../components/HelpOrderedList";
import { HelpSubsection } from "../components/HelpSubsection";
import { HelpCallout } from "../components/HelpCallout";
import { HelpTabs } from "../components/HelpTabs";
import { HelpTab } from "../components/HelpTab";

// Every anchor used by the Purple Line table of contents is listed here.
// The same tab maps also allow links to nested sections to open the correct tab.
export const purpleLineTocItems = [
  { label: "DNA Subway 2.0 – Purple Line", href: "#purple-line", level: 0 },
  { label: "Introduction", href: "#purple-line-intro", level: 1 },
  { label: "Overview", href: "#purple-line-overview", level: 1 },

  { label: "Manage — Illumina", href: "#purple-line-manage", level: 1 },
  { label: "Import Illumina sequence data", href: "#purple-line-illumina-select", level: 2 },
  //{ label: "Add From CyVerse", href: "#purple-line-illumina-cyverse", level: 3 },
  //{ label: "Upload FASTQ.GZ files", href: "#purple-line-illumina-upload", level: 3 },
  { label: "Add metadata", href: "#purple-line-illumina-metadata", level: 2 },
  //{ label: "Existing metadata file", href: "#purple-line-illumina-metadata-existing", level: 3 },
  //{ label: "Create a metadata file", href: "#purple-line-illumina-metadata-create", level: 3 },
  //{ label: "Working with sample metadata", href: "#purple-line-illumina-metadata-concept", level: 3 },
  { label: "Manage — Nanopore", href: "#purple-line-nanopore-manage", level: 1 },
  { label: "Import Nanopore sequences", href: "#purple-line-nanopore-select", level: 2 },
  //{ label: "Import from DNA Subway", href: "#purple-line-nanopore-import-dna-subway", level: 3 },
  //{ label: "Upload from Device", href: "#purple-line-nanopore-upload-device", level: 3 },
  //{ label: "Upload nested folders (fastq_pass)", href: "#purple-line-nanopore-upload-nested", level: 4 },
  //{ label: "Upload multiple files (fastq)", href: "#purple-line-nanopore-upload-multiple", level: 4 },
  { label: "Add metadata", href: "#purple-line-nanopore-metadata", level: 2 },
  //{ label: "Existing metadata file", href: "#purple-line-nanopore-metadata-existing", level: 3 },
  //{ label: "Create a metadata file", href: "#purple-line-nanopore-metadata-create", level: 3 },

  { label: "Refine — Illumina", href: "#purple-line-refine", level: 1 },
  //{ label: "Trim with DADA2", href: "#purple-line-illumina-dada2", level: 2 },
  { label: "Demultiplex and quality control", href: "#purple-line-illumina-demultiplex", level: 2 },
  { label: "Trim with DADA2", href: "#purple-line-illumina-trimming", level: 2 },
  //{ label: "Use the Demultiplexing Summary", href: "#purple-line-illumina-trimming-tip", level: 4 },
  //{ label: "Review DADA2 results", href: "#purple-line-illumina-review", level: 3 },
  //{ label: "Reviewing trimming results", href: "#purple-line-illumina-review-tip", level: 4 },
  //{ label: "Compare repeated DADA2 jobs", href: "#purple-line-illumina-compare-jobs-tip", level: 3 },
  //{ label: "Performing multiple jobs", href: "#purple-line-illumina-multiple-jobs", level: 3 },
  { label: "Alpha Rarefaction", href: "#purple-line-illumina-rarefaction", level: 2 },
  //{ label: "Choosing a rarefaction depth", href: "#purple-line-illumina-rarefaction-depth-tip", level: 3 },
  //{ label: "View and interpret the plot", href: "#purple-line-illumina-rarefaction-plot", level: 3 },
  //{ label: "Balance diversity and sample retention", href: "#purple-line-illumina-rarefaction-balance-tip", level: 4 },
  //{ label: "Explore the plot", href: "#purple-line-illumina-rarefaction-explore-tip", level: 4 },
  //{ label: "Select results for downstream analysis", href: "#purple-line-illumina-rarefaction-primary", level: 3 },

  { label: "Refine — Nanopore", href: "#purple-line-nanopore-refine", level: 1 },
  { label: "PRONAME Import", href: "#purple-line-nanopore-proname", level: 2 },
  //{ label: "Review PRONAME Import results", href: "#purple-line-nanopore-proname-tip", level: 3 },
  { label: "Filter Reads", href: "#purple-line-nanopore-filter", level: 2 },
  //{ label: "Use read length, quality, and read type", href: "#purple-line-nanopore-filter-tip", level: 3 },
  //{ label: "Understanding Q scores", href: "#purple-line-nanopore-qscore-tip", level: 3 },
  { label: "Refine Reads", href: "#purple-line-nanopore-refine-reads", level: 2 },
  //{ label: "Understanding Refine Reads settings", href: "#purple-line-nanopore-refine-tip", level: 3 },
  { label: "Alpha Rarefaction", href: "#purple-line-nanopore-rarefaction", level: 2 },
  //{ label: "Choosing a rarefaction depth", href: "#purple-line-nanopore-rarefaction-depth-tip", level: 3 },
  //{ label: "View and interpret the plot", href: "#purple-line-nanopore-rarefaction-plot", level: 3 },
  //{ label: "Balance diversity and sample retention", href: "#purple-line-nanopore-rarefaction-balance-tip", level: 4 },
  //{ label: "Explore the plot", href: "#purple-line-nanopore-rarefaction-explore-tip", level: 4 },
  //{ label: "Select results for downstream analysis", href: "#purple-line-nanopore-rarefaction-primary", level: 3 },

  { label: "Analyze — Taxonomy and diversity", href: "#purple-line-analyze", level: 1 },
  { label: "Core Metrics", href: "#purple-line-core-metrics", level: 2 },
  //{ label: "Available classifiers", href: "#purple-line-classifiers", level: 3 },
  //{ label: "Choose a sampling depth", href: "#purple-line-sampling-depth", level: 3 },
  //{ label: "Review Core Metrics results", href: "#purple-line-review-core-metrics", level: 3 },
  { label: "Alpha Diversity", href: "#purple-line-alpha-diversity", level: 3 },
  { label: "Beta Diversity", href: "#purple-line-beta-diversity", level: 3 },
  //{ label: "Emperor plots", href: "#purple-line-emperor", level: 3 },
  //{ label: "Interpreting PCoA plots", href: "#purple-line-pcoa-tip", level: 4 },
  //{ label: "Bioenv results", href: "#purple-line-bioenv", level: 3 },
  { label: "Taxonomic Diversity", href: "#purple-line-taxonomic-diversity", level: 3 },
  { label: "Differential Abundance", href: "#purple-line-differential-abundance", level: 2 },
  //{ label: "Review Differential Abundance results", href: "#purple-line-differential-results", level: 3 },
];

export const purpleLineTabHashToTab = {
  "purple-line-illumina-manage": 0,
  "purple-line-illumina-select": 0,
  "purple-line-illumina-cyverse": 0,
  "purple-line-illumina-upload": 0,
  "purple-line-illumina-metadata": 0,
  "purple-line-illumina-metadata-existing": 0,
  "purple-line-illumina-metadata-create": 0,
  "purple-line-illumina-metadata-concept": 0,
  "purple-line-nanopore-manage": 1,
  "purple-line-nanopore-select": 1,
  "purple-line-nanopore-import-dna-subway": 1,
  "purple-line-nanopore-upload-device": 1,
  "purple-line-nanopore-upload-nested": 1,
  "purple-line-nanopore-upload-multiple": 1,
  "purple-line-nanopore-metadata": 1,
  "purple-line-nanopore-metadata-existing": 1,
  "purple-line-nanopore-metadata-create": 1,
};

export const purpleLineTabHashToHeading = Object.fromEntries(
  Object.keys(purpleLineTabHashToTab).map((hash) => [hash, "purple-line-manage"])
);

export const purpleLineRefineHashToTab = {
  "purple-line-illumina-refine": 0,
  "purple-line-illumina-dada2": 0,
  "purple-line-illumina-demultiplex": 0,
  "purple-line-illumina-trimming": 0,
  "purple-line-illumina-trimming-tip": 0,
  "purple-line-illumina-review": 0,
  "purple-line-illumina-review-tip": 0,
  "purple-line-illumina-multiple-jobs": 0,
  "purple-line-illumina-rarefaction": 0,
  "purple-line-illumina-rarefaction-depth-tip": 0,
  "purple-line-illumina-rarefaction-plot": 0,
  "purple-line-illumina-rarefaction-balance-tip": 0,
  "purple-line-illumina-rarefaction-explore-tip": 0,
  "purple-line-illumina-rarefaction-primary": 0,
  "purple-line-nanopore-refine": 1,
  "purple-line-nanopore-proname": 1,
  "purple-line-nanopore-proname-tip": 1,
  "purple-line-nanopore-filter": 1,
  "purple-line-nanopore-filter-tip": 1,
  "purple-line-nanopore-qscore-tip": 1,
  "purple-line-nanopore-refine-reads": 1,
  "purple-line-nanopore-refine-tip": 1,
  "purple-line-nanopore-rarefaction": 1,
  "purple-line-nanopore-rarefaction-depth-tip": 1,
  "purple-line-nanopore-rarefaction-plot": 1,
  "purple-line-nanopore-rarefaction-balance-tip": 1,
  "purple-line-nanopore-rarefaction-explore-tip": 1,
  "purple-line-nanopore-rarefaction-primary": 1,
};

export const purpleLineRefineHashToHeading = Object.fromEntries(
  Object.keys(purpleLineRefineHashToTab).map((hash) => [hash, "purple-line-refine"])
);

function MetadataInstructions({ idPrefix, isNanopore = false }) {
  const ext = isNanopore ? "tab-delimited .txt or .tsv" : "tab-separated text file with a .txt or .tsv extension";
  return (
    <HelpSubsection title="Add Metadata" id={`${idPrefix}-metadata`}>
      <HelpBody>
        Metadata contain information describing each sample in your experiment. These data are required for organizing samples and for many of the comparisons and visualizations performed later in the Purple Line workflow.
      </HelpBody>
      <HelpBody>There are three ways to add metadata: Upload, Add, or Create New:</HelpBody>
      <HelpSubsection title="A. Working with an existing metadata file (Upload from Device or Add From CyVerse)" id={`${idPrefix}-metadata-existing`}>
        <HelpList>
          <HelpListItem><strong>Upload From Device:</strong> Upload an existing QIIME 2-compatible metadata file from your computer or device.</HelpListItem>
          <HelpListItem><strong>Add From CyVerse:</strong> Import an existing metadata file stored in CyVerse.</HelpListItem>
        </HelpList>
        <HelpBody>Prepare the file according to the QIIME 2 metadata requirements and save it as a {ext}.</HelpBody>
        <HelpOrderedList>
          <HelpListItem>Click “Upload From Device” to upload a metadata file from your computer or device, or click “Add From CyVerse” to import a metadata file stored in CyVerse.</HelpListItem>
          <HelpListItem>Navigate to and select the metadata file you wish to use.</HelpListItem>
          <HelpListItem>From the “Metadata” dropdown, select the file you will use for this analysis.</HelpListItem>
          <HelpListItem>Review the imported metadata and correct any errors identified by DNA Subway.</HelpListItem>
          <HelpListItem>Click “Validate” to confirm that the metadata are properly formatted and correspond to the sequence data included in your project. Fix any errors, then validate again.</HelpListItem>
        </HelpOrderedList>
        <HelpCallout variant="note" title="Note">
          An uploaded or imported metadata file must pass validation before you can proceed to the next stop.
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="B. Create a new metadata file (Create New)" id={`${idPrefix}-metadata-create`}>
        <HelpBody>
          You can also create a QIIME 2-compatible metadata file within DNA Subway. Creating the file within Purple Line can help identify formatting problems as metadata are entered.
        </HelpBody>
        <HelpOrderedList>
          <HelpListItem>Under “Add Metadata”, click “Create New”.</HelpListItem>
          <HelpListItem>Enter a unique Sample ID for each sample.</HelpListItem>
          <HelpListItem>Add columns containing the information you wish to associate with each sample.</HelpListItem>
          <HelpListItem>Ensure that the final column contains a sample description.</HelpListItem>
          <HelpListItem>Review and correct any entries identified as errors.</HelpListItem>
          <HelpListItem>Click “Save” to save the metadata file.</HelpListItem>
          <HelpListItem>Click “Validate” to confirm that the completed metadata file meets formatting requirements and corresponds to the sequence data in your project.</HelpListItem>
        </HelpOrderedList>
        <HelpBody>
          DNA Subway identifies some metadata errors as you enter or edit information. However, you must still use “Validate” to confirm the complete metadata file before proceeding.
        </HelpBody>
      </HelpSubsection>
    </HelpSubsection>
  );
}

function MetadataConcept({ id }) {
  return (
    <HelpCallout variant="concept" title="Working with sample metadata" id={id}>
      <HelpBody>
        Metadata describe the samples associated with your DNA sequence data. For example, metadata might describe where a sample was collected, the experimental treatment it received, the date of collection, or another characteristic that you want to compare among samples. Later analyses can use these metadata to organize samples into groups and investigate whether their biological communities differ.
      </HelpBody>
      <HelpBody>
        A QIIME 2 metadata file is organized as a table. Each row represents a sample, while columns contain information associated with that sample. The first column identifies the samples, and additional columns describe sample characteristics.
      </HelpBody>
      <HelpBody>When preparing metadata, keep the following requirements in mind:</HelpBody>
      <HelpList>
        <HelpListItem>The first column must contain the sample IDs. DNA Subway uses <code>#SampleID</code> when creating a new metadata file. QIIME 2 also recognizes several alternative ID-column names.</HelpListItem>
        <HelpListItem>Every Sample ID must be unique and cannot be empty.</HelpListItem>
        <HelpListItem>Sample IDs cannot begin with <code>#</code>.</HelpListItem>
        <HelpListItem>At least one Sample ID must be present.</HelpListItem>
        <HelpListItem>Additional columns may contain categorical information, such as treatment or collection location, or numeric information, such as temperature or pH.</HelpListItem>
        <HelpListItem>Column names must be unique and cannot be empty.</HelpListItem>
        <HelpListItem>Empty cells represent missing data.</HelpListItem>
        <HelpListItem>QIIME 2 ignores leading and trailing whitespace in metadata cells.</HelpListItem>
        <HelpListItem>When creating metadata within DNA Subway, the final column must contain a sample description.</HelpListItem>
      </HelpList>
      <HelpBody>
        QIIME 2 generally interprets columns containing only numbers or missing values as numeric and columns containing other values as categorical. When creating metadata within DNA Subway, you can specify or change the data type assigned to a column.
      </HelpBody>
      <HelpCallout variant="note" title="Note">
        A metadata file can be correctly formatted but still fail DNA Subway validation if its sample IDs do not match the samples in your project.
      </HelpCallout>
    </HelpCallout>
  );
}

function ManageIllumina() {
  return (
    <HelpSubsection title="Manage — Add Illumina sequence data and metadata" id="purple-line-illumina-manage">
      <HelpBody>
        At the Manage stop, you will add the Illumina sequence data and metadata to be used in your project. Illumina sequence data must be provided as compressed FASTQ (.fastq.gz) files. You must also provide a properly formatted metadata file describing the samples in your project.
      </HelpBody>
      <HelpSubsection title="SELECT — Importing Illumina sequence data" id="purple-line-illumina-select">
        <HelpBody>
          There are two ways to add Illumina sequence data: Add from CyVerse to import .fastq.gz files stored in CyVerse, or Upload FASTQ.GZ files to upload .fastq.gz files directly from your computer or device. Follow the directions for your chosen input method.
        </HelpBody>
        <HelpSubsection title="A. Add From CyVerse" id="purple-line-illumina-cyverse">
          <HelpOrderedList type="i">
            <HelpListItem>Click “Add From CyVerse”.</HelpListItem>
            <HelpListItem>Enter your CyVerse login credentials and click “Login”.</HelpListItem>
            <HelpListItem>Navigate to the location of your Illumina sequence files.</HelpListItem>
            <HelpListItem>Select the .fastq.gz files you wish to add to your project; click “Add to Project”. When you are done adding all files, click “Close”.</HelpListItem>
          </HelpOrderedList>
        </HelpSubsection>
        <HelpSubsection title="B. Upload FASTQ.GZ files" id="purple-line-illumina-upload">
          <HelpOrderedList type="i">
            <HelpListItem>Click the “Upload FASTQ.GZ files” area.</HelpListItem>
            <HelpListItem>Navigate to the folder containing your sequence files and select the .fastq.gz files you want to add to your project.</HelpListItem>
            <HelpListItem>Select the .fastq.gz files you want to add, then click “Add to Project”. When you have added all files, click “Close”.</HelpListItem>
          </HelpOrderedList>
        </HelpSubsection>
        <HelpBody>Added sequence files will appear under Project Files.</HelpBody>
      </HelpSubsection>
      <MetadataInstructions idPrefix="purple-line-illumina" />
      <MetadataConcept id="purple-line-illumina-metadata-concept" />
      <HelpBody>After adding your sequence data and validating the metadata, click “Next Stop” to continue to the Refine stop.</HelpBody>
    </HelpSubsection>
  );
}

function ManageNanopore() {
  return (
    <HelpSubsection title="Manage — Add Nanopore sequence data and metadata" id="purple-line-nanopore-manage">
      <HelpBody>
        At the Manage stop, you will add the Nanopore sequence data and metadata to be used in your project. Nanopore sequence data must be provided as basecalled FASTQ files. You must also provide a properly formatted metadata file describing the samples in your project.
      </HelpBody>
      <HelpSubsection title="SELECT — Importing Nanopore Sequences" id="purple-line-nanopore-select">
        <HelpBody>
          There are several ways to add Nanopore sequence data. You can import data already stored in DNA Subway from Sample Sets, Sequence Collection, or Basecall Results, or upload FASTQ data directly from your computer or device.
        </HelpBody>
        <HelpSubsection title="1. Import from DNA Subway" id="purple-line-nanopore-import-dna-subway">
          <HelpBody>If your Nanopore sequence data are already available in DNA Subway, select the appropriate source:</HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              <strong>Sample Sets</strong>
              <HelpOrderedList type="a">
                <HelpListItem>Click “Sample Sets”.</HelpListItem>
                <HelpListItem>Select the Sample Set containing the Nanopore sequence data you wish to use.</HelpListItem>
                <HelpListItem>Add the selected data to your project.</HelpListItem>
              </HelpOrderedList>
            </HelpListItem>
            <HelpListItem>
              <strong>Sequence Collection</strong>
              <HelpOrderedList type="a">
                <HelpListItem>Click “Sequence Collection”.</HelpListItem>
                <HelpListItem>Choose the “Nanopore Sequences” tab.</HelpListItem>
                <HelpListItem>Select the Nanopore sequence data you wish to use.</HelpListItem>
                <HelpListItem>Click “Add to Project” to add the selected data to your project.</HelpListItem>
              </HelpOrderedList>
            </HelpListItem>
            <HelpListItem>
              <strong>Basecall Results</strong>
              <HelpOrderedList type="a">
                <HelpListItem>Click “Basecall Results”.</HelpListItem>
                <HelpListItem>Select the completed Nanopore basecalling result you wish to use.</HelpListItem>
                <HelpListItem>Click “Add to Project” to add the selected data to your project.</HelpListItem>
              </HelpOrderedList>
            </HelpListItem>
          </HelpOrderedList>
        </HelpSubsection>
        <HelpSubsection title="2. Upload from Device" id="purple-line-nanopore-upload-device">
          <HelpBody>If your basecalled Nanopore sequence data are stored on your computer or device, choose the upload option that matches how your FASTQ files are organized:</HelpBody>
          <HelpSubsection title="Upload nested folders (fastq_pass)" id="purple-line-nanopore-upload-nested">
            <HelpOrderedList>
              <HelpListItem>Select “Upload nested folders (fastq_pass)”.</HelpListItem>
              <HelpListItem>Click “Upload”.</HelpListItem>
              <HelpListItem>Navigate to and select the fastq_pass folder containing your Nanopore sequence data.</HelpListItem>
              <HelpListItem>Upload the folder and its contents to the project.</HelpListItem>
            </HelpOrderedList>
            <HelpBody>Use this option when your Nanopore output is organized as a fastq_pass folder with nested folders containing FASTQ files, such as folders corresponding to individual barcoded samples.</HelpBody>
          </HelpSubsection>
          <HelpSubsection title="Upload multiple files (fastq)" id="purple-line-nanopore-upload-multiple">
            <HelpOrderedList>
              <HelpListItem>Select “Upload multiple files (fastq)”.</HelpListItem>
              <HelpListItem>Under “Create a name for this file group”, enter your desired name.</HelpListItem>
              <HelpListItem>Click “Upload”.</HelpListItem>
              <HelpListItem>Navigate to the location containing your FASTQ files.</HelpListItem>
              <HelpListItem>Select the FASTQ files you wish to add to your project and upload them.</HelpListItem>
            </HelpOrderedList>
            <HelpBody>Use this option when your sequence data are stored as individual FASTQ files rather than within a nested fastq_pass folder.</HelpBody>
          </HelpSubsection>
        </HelpSubsection>
        <HelpBody>Added sequence files will appear under Project Files.</HelpBody>
        <HelpCallout variant="note" title="Note">
          Purple Line uses basecalled FASTQ sequence data. If you have raw Nanopore signal data, basecall the data before beginning the Purple Line analysis. If you performed basecalling in DNA Subway, you can import the resulting sequence data directly using “Basecall Results”.
        </HelpCallout>
      </HelpSubsection>
      <MetadataInstructions idPrefix="purple-line-nanopore" isNanopore />
      <HelpBody>After adding your sequence data and validating the metadata, click “Next Stop” to continue to the Refine stop.</HelpBody>
    </HelpSubsection>
  );
}

function Manage() {
  const [tabValue, setTabValue] = useState(0);
  return (
    <HelpSection title="Manage" id="purple-line-manage-section">
      <HelpBody>
        Add the sequence data and sample metadata for your project. The available import options and sequence-file requirements depend on whether your project uses Illumina or Nanopore data.
      </HelpBody>
      <HelpTabs
        headingId="purple-line-manage"
        heading="Manage — Add sequence data and metadata"
        value={tabValue}
        onChange={setTabValue}
        hashToTab={purpleLineTabHashToTab}
        hashToHeading={purpleLineTabHashToHeading}
      >
        <HelpTab label="Illumina"><ManageIllumina /></HelpTab>
        <HelpTab label="Nanopore"><ManageNanopore /></HelpTab>
      </HelpTabs>
    </HelpSection>
  );
}

function AlphaRarefaction({ idPrefix, noun = "reads", useObservations = false }) {
  const plural = noun;
  const introNoun = useObservations ? "sequence observations" : "sequence reads";
  return (
    <HelpSubsection title="Alpha Rarefaction" id={`${idPrefix}-rarefaction`}>
      <HelpBody>
        Samples often contain different numbers of {introNoun}. This can make diversity difficult to compare because a sample with more {useObservations ? "sequence data" : "reads"} has more opportunities to reveal additional sequence features. Alpha rarefaction examines how the diversity observed within each sample changes as different numbers of {plural} are sampled. The resulting rarefaction curves can help you choose an appropriate sampling depth for later diversity analyses.
      </HelpBody>
      <HelpOrderedList>
        <HelpListItem>Click “Alpha Rarefaction”.</HelpListItem>
        <HelpListItem>
          Under “Enter Rarefaction Depth”, enter values for “Min. Depth” and “Max. Depth”.
          <HelpList>
            <HelpListItem><strong>Min. Depth</strong> sets the lowest number of {plural} that will be sampled when constructing the rarefaction curves. Choose a relatively low value so that you can see how diversity changes as sampling depth begins to increase.</HelpListItem>
            <HelpListItem><strong>Max. Depth</strong> sets the highest number of {plural} that will be sampled. Review the {useObservations ? "sequence counts" : "read counts"} for your samples from the {useObservations ? "Refine Reads" : "DADA2"} results and choose a value that explores a useful range of your data. There is no single correct maximum depth; the appropriate value depends on the amount of sequence data available for your samples.</HelpListItem>
          </HelpList>
        </HelpListItem>
        <HelpListItem>Click “Submit Job”.</HelpListItem>
        <HelpListItem>When the job is complete, view the Alpha Rarefaction results and examine the rarefaction curves.</HelpListItem>
      </HelpOrderedList>
      <HelpCallout variant="tip" title="Choosing a rarefaction depth" id={`${idPrefix}-rarefaction-depth-tip`}>
        <HelpBody>
          Use the {useObservations ? "Refine Reads" : "DADA2 Stats"} results to examine how many {plural} remain in each sample before setting the rarefaction range. For the Max. Depth, choose a value high enough to determine whether the rarefaction curves begin to level off, but keep the {useObservations ? "sequence counts" : "read counts"} of your samples in mind. At higher depths, samples with fewer {plural} can no longer contribute to the calculation.
        </HelpBody>
        <HelpBody>
          When reviewing the completed rarefaction plot, look for the region where the curves begin to level off. A leveling curve indicates that increasing sampling depth is revealing relatively little additional diversity. The goal for later analyses is generally to choose a depth that captures much of the observed diversity while retaining as many useful samples as possible.
        </HelpBody>
        <HelpBody>
          Rarefaction is a useful approach for exploring and comparing diversity when {useObservations ? "sampling depths" : "sequencing depths"} differ, but it also involves discarding some sequence observations{useObservations ? "" : " and has recognized statistical limitations"}. Interpret rarefaction results as one part of evaluating your dataset rather than as a measure of the complete diversity present in the original environment.
        </HelpBody>
      </HelpCallout>
      <HelpSubsection title="View and interpret Alpha Rarefaction Plot" id={`${idPrefix}-rarefaction-plot`}>
        <HelpBody>
          When the Alpha Rarefaction job is complete, use the interactive plot to examine how estimates of diversity change as more {plural} are sampled.
        </HelpBody>
        <HelpOrderedList>
          <HelpListItem>Click the “View Result” dropdown for the completed Alpha Rarefaction job.</HelpListItem>
          <HelpListItem>Select “Alpha Rarefaction Plot”.</HelpListItem>
          <HelpListItem>
            In the plot display, use the “Metric” dropdown to choose the measure of alpha diversity you want to examine:
            <HelpList>
              <HelpListItem><strong>faith_pd</strong> — Measures diversity while also considering how different the organisms or sequence features are from one another.</HelpListItem>
              <HelpListItem><strong>observed_features</strong> — Counts the number of different sequence features{useObservations ? " observed in a sample" : ", such as ASVs, observed in a sample"}. This is a measure of richness.</HelpListItem>
              <HelpListItem><strong>shannon</strong> — Considers both the number of different features present and how evenly their sequences are distributed. A community containing many features at similar abundances generally has a higher Shannon diversity than one dominated by only a few features.</HelpListItem>
            </HelpList>
          </HelpListItem>
          <HelpListItem>Use the “Sample Metadata Column” dropdown to select a characteristic from your metadata. The plot will redraw the samples according to that variable, allowing you to compare groups such as different treatments, locations, sample types, or other characteristics recorded in your project.</HelpListItem>
          <HelpListItem>Examine the upper plot (labeled on the y-axis by metric) to see how the selected diversity metric changes as sampling depth increases. The lines connect the median diversity values at each sampling depth. Look for regions where the lines begin to level off. A curve that levels off suggests that sampling additional sequences is revealing relatively little additional diversity.</HelpListItem>
          <HelpListItem>Examine the box plots in the upper plot to compare the distribution of diversity values within each metadata group. The center line represents the median, the box contains the middle portion of the values, and the whiskers show a wider range of the distribution.</HelpListItem>
          <HelpListItem>Use the lower plot, labeled “Number of samples”, to see how many samples remain in each group at each sampling depth. If the selected depth is greater than the number of {plural} available for a sample, that sample cannot be included at that depth.</HelpListItem>
        </HelpOrderedList>
        <HelpCallout variant="note" title="Note">
          The “Sample Metadata Column” menu includes categorical metadata that can be used to group samples, such as treatment, location, or sample type. Metadata columns containing numerical or other non-categorical data may be omitted from this menu and therefore will not be available for grouping the Alpha Rarefaction Plot.
        </HelpCallout>
        <HelpCallout variant="tip" title="Balance diversity information with sample retention" id={`${idPrefix}-rarefaction-balance-tip`}>
          <HelpBody>
            A useful sampling depth should capture much of the diversity present in your samples without excluding too many samples from the analysis. Look at the upper and lower plots together. A depth where the diversity curves are beginning to level off may be useful, but increasing the depth too far can cause samples with fewer {plural} to disappear from the analysis.
          </HelpBody>
          <HelpBody>
            Also use “Sample Metadata Column” to check whether samples are being lost disproportionately from a particular experimental group. Losing many samples—or most samples from one group—could make later comparisons less representative.
          </HelpBody>
        </HelpCallout>
        <HelpCallout variant="tip" title="Explore the plot" id={`${idPrefix}-rarefaction-explore-tip`}>
          Use the symbols in the plot legend to control what is displayed. Click the box symbols to show or hide the line charts, and click the circles to show or hide the box plots and scatter plots. Switching among faith_pd, observed_features, and shannon, and grouping the data using different metadata columns, can help you examine different aspects of diversity in your samples.
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="Adjust rarefaction settings and select results for downstream analysis" id={`${idPrefix}-rarefaction-primary`}>
        <HelpOrderedList>
          <HelpListItem>Review the completed Alpha Rarefaction Plot and determine whether the selected Min. Depth and Max. Depth provide an appropriate view of your data.</HelpListItem>
          <HelpListItem>If needed, return to Alpha Rarefaction and enter new values for Min. Depth and Max. Depth. For example, increase the maximum depth if the diversity curves have not begun to level off, or reduce it if too many samples are being excluded at higher depths. If you choose not to adjust the settings, proceed to the Next Stop.</HelpListItem>
          <HelpListItem>Click “Submit Job” to run Alpha Rarefaction again using the new depth settings.</HelpListItem>
          <HelpListItem>Compare the results from the completed Alpha Rarefaction jobs and choose the job that provides the most appropriate balance between capturing diversity and retaining samples.</HelpListItem>
          <HelpListItem>Click “Set as Primary” for the job you want to use in downstream analyses.</HelpListItem>
          <HelpListItem>Confirm that the selected job is marked “Primary Job”.</HelpListItem>
          <HelpListItem>Click “Next Stop” to continue to the next stop using the results from the Primary Job.</HelpListItem>
        </HelpOrderedList>
      </HelpSubsection>
    </HelpSubsection>
  );
}

function RefineIllumina() {
  return (
    <HelpSubsection title="Refine — Process and prepare Illumina sequence data" id="purple-line-illumina-refine">
      <HelpBody>
        At the Refine stop, you will process your Illumina sequence data so that it can be used for downstream analysis. You will first examine and organize your sequence reads with Demultiplex, then use DADA2 to reduce the effects of sequencing errors and identify amplicon sequence variants (ASVs). Finally, you will use Alpha Rarefaction to examine how sequencing depth affects the diversity observed in your samples and to help prepare your data for later comparisons.
      </HelpBody>
      <HelpSubsection title="Trim with DADA2" id="purple-line-illumina-dada2">
        <HelpSubsection title="Demultiplex" id="purple-line-illumina-demultiplex">
          <HelpBody>
            DADA2 processes Illumina sequence reads to reduce the effects of sequencing errors and identify the DNA sequences represented in your samples. The resulting unique sequences, called amplicon sequence variants (ASVs), are used in later Purple Line analyses.
          </HelpBody>
          <HelpOrderedList>
            <HelpListItem>Click “Demultiplex”.</HelpListItem>
            <HelpListItem>Under “Enter the number of random sequences to sample for quality control”, enter the number of sequences to examine; 1,000 sequences is recommended.</HelpListItem>
            <HelpListItem>Click “Submit Job” to run the Demultiplexing analysis.</HelpListItem>
            <HelpListItem>When the analysis is complete, open the Demultiplexing Summary and review the quality-control and sequence-processing results before continuing.</HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="note" title="Note">
            Sampling 1,000 sequences provides a manageable subset of the data for evaluating sequence quality. This setting does not limit the total number of sequences processed by DADA2.
          </HelpCallout>
        </HelpSubsection>
        <HelpSubsection title="Trimming" id="purple-line-illumina-trimming">
          <HelpBody>
            After Demultiplex is complete, review the Demultiplexing Summary before running DADA2. You may optionally use the Trim Left and Truncation Length settings to remove portions of the reads that are likely to contain lower-quality or unwanted sequence.
          </HelpBody>
          <HelpOrderedList>
            <HelpListItem>Once your job is completed, open “Trim with DADA2”.</HelpListItem>
            <HelpListItem>If needed, enter a value for “Trim Left”. This removes the specified number of bases from the beginning (5′ end) of each read. Use this option when the beginning of the reads contains sequences that should not be included in the analysis, such as primers or consistently low-quality bases.</HelpListItem>
            <HelpListItem>If needed, enter a value for “Truncation Length”. This shortens each read to the specified length by removing sequence from the 3′ end. This can be useful when sequence quality decreases toward the ends of the reads.</HelpListItem>
            <HelpListItem>If the sequence quality is acceptable across the region you want to analyze, you may leave the trimming settings unchanged.</HelpListItem>
            <HelpListItem>Under “Select Metadata File”, choose the metadata file for your project. Click “Submit Job” to run DADA2 with the selected settings.</HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="tip" title="Use the Demultiplexing Summary to guide trimming" id="purple-line-illumina-trimming-tip">
            Examine the Interactive Quality Plot in the Demultiplexing Summary before choosing trimming settings. The plot shows how sequence quality changes across the length of the reads. Look for positions where quality begins to decline consistently across many reads, especially near the beginning or end of the sequences.
            <HelpBody>
              Use Trim Left if you need to remove low-quality or unwanted sequences from the beginning of the reads. Use Truncation Length to remove lower-quality sequences from the end of the reads. Avoid trimming more sequences than necessary. If the Interactive Quality Plot shows good quality across the region you want to analyze, additional trimming may not be needed.
            </HelpBody>
          </HelpCallout>
        </HelpSubsection>
      </HelpSubsection>
      <HelpSubsection title="Review DADA2 Results" id="purple-line-illumina-review">
        <HelpBody>
          When the DADA2 job is complete, DNA Subway displays the settings used for that analysis, including trimLeft, truncLen, and the metadata file. Review these settings so you know how the sequence data were processed, especially if you have run DADA2 more than once.
        </HelpBody>
        <HelpOrderedList>
          <HelpListItem>Locate the completed DADA2 job and review the displayed trimLeft, truncLen, and metadata settings.</HelpListItem>
          <HelpListItem>Click the “View Result” dropdown.</HelpListItem>
          <HelpListItem>Click “Job Details”.</HelpListItem>
          <HelpListItem>
            Select one of the available results:
            <HelpList>
              <HelpListItem>Trim Table</HelpListItem>
              <HelpListItem>Stats</HelpListItem>
              <HelpListItem>Representative Sequences</HelpListItem>
            </HelpList>
          </HelpListItem>
        </HelpOrderedList>
        <HelpCallout variant="tip" title="Reviewing trimming results" id="purple-line-illumina-review-tip">
          <HelpBody>
            <strong>Trim Table:</strong> Open “Trim Table” to examine the sequence features produced by DADA2 and how frequently they occur across your samples. Use this result to get an overall view of how much sequence information remains after filtering and trimming.
          </HelpBody>
          <HelpBody>
            <strong>Stats:</strong> Open “Stats” to review how reads were processed during the DADA2 analysis. Pay particular attention to the number of retained reads after filtering and other processing steps. If a large proportion of reads were lost, consider whether your trimming settings may have removed too much sequence or whether the original reads contained substantial low-quality data. The results are linked to your project metadata, allowing you to examine the effects of filtering and trimming sample by sample.
          </HelpBody>
          <HelpBody>
            Compare how many reads were retained across individual samples and experimental groups. If one sample, treatment, collection site, or other group defined in your metadata loses substantially more reads than others, trimming may be introducing an unintended bias into the dataset.
          </HelpBody>
          <HelpBody>
            <strong>Representative Sequences:</strong> Open “Representative Sequences” to examine the amplicon sequence variants (ASVs) identified by DADA2. Each representative sequence is a distinct sequence inferred from the data after accounting for likely sequencing errors. These sequences can later be compared with reference data to help determine their taxonomic assignment. You can click representative sequences to externally perform BLAST searches.
          </HelpBody>
        </HelpCallout>
        <HelpCallout variant="tip" title="Compare repeated DADA2 jobs" id="purple-line-illumina-compare-jobs-tip">
          If you ran DADA2 more than once using different Trim Left or Truncation Length settings, compare the results of the completed jobs. Look at the Stats and Trim Table together to determine whether trimming improved sequence quality without unnecessarily removing large numbers of reads. You can then select the DADA2 job with the most appropriate results to use in the next analysis step.
        </HelpCallout>
      </HelpSubsection>
      <HelpCallout variant="note" title="Performing multiple jobs" id="purple-line-illumina-multiple-jobs">
        <HelpBody>
          If you run an analysis more than once using different parameters—for example, comparing several Truncation Length settings with DADA2—each run is saved as a separate job. Before continuing to the next analysis step, you must choose which job's results should be used.
        </HelpBody>
        <HelpBody>
          Review the results from your completed jobs, then click “Set as Primary” for the job you want to use in downstream analyses. The selected job will be labeled “Primary Job”. You can change the Primary Job if you later decide that another set of results is more appropriate.
        </HelpBody>
      </HelpCallout>
      <AlphaRarefaction idPrefix="purple-line-illumina" noun="reads" />
    </HelpSubsection>
  );
}

function RefineNanopore() {
  return (
    <HelpSubsection title="Refine — Process and prepare Nanopore sequence data" id="purple-line-nanopore-refine">
      <HelpBody>
        At the Refine stop, you will process your Nanopore reads so that they can be used for downstream diversity and taxonomic analyses. The Nanopore workflow begins with PRONAME Import, which prepares the sequence data for PRONAME processing. You will then use Filter Reads to select reads based on quality and length, Refine Reads to generate higher-quality representative sequences, and Alpha Rarefaction to examine how sequencing depth affects the diversity observed in your samples.
      </HelpBody>
      <HelpSubsection title="PRONAME Import" id="purple-line-nanopore-proname">
        <HelpBody>
          PRONAME Import prepares your Nanopore FASTQ data for the PRONAME workflow. During this step, you identify the sequencing kit used to generate the data and indicate whether the dataset contains duplex reads. You can also optionally remove adapter and primer sequences before continuing.
        </HelpBody>
        <HelpOrderedList>
          <HelpListItem>Under “Select Sequencing Kit Type”, choose the Oxford Nanopore sequencing kit used to generate your data. Select the kit that matches your sequencing experiment.</HelpListItem>
          <HelpListItem>If your dataset contains duplex reads, select “Has Duplex Reads”. Duplex reads are produced when both strands of the same DNA molecule have been sequenced and combined, generally providing higher sequence accuracy than simplex reads. Leave this option unchecked if your dataset does not contain duplex reads.</HelpListItem>
          <HelpListItem>If adapter sequences are still present in your FASTQ reads, select “Trim Adapters”. Adapter sequences are added during library preparation and are not part of the biological DNA sequence being analyzed.</HelpListItem>
          <HelpListItem>If primer sequences should be removed from the reads, select “Trim Primers”. Primers are the short DNA sequences used to amplify the target region. Removing them helps ensure that comparisons among reads are based on the biological sequence rather than the primer sequence.</HelpListItem>
          <HelpListItem>
            When “Trim Primers” is selected, provide the primers used to generate your amplicons:
            <HelpOrderedList type="a">
              <HelpListItem>Under “Primer Pair (Optional)”, select a known primer pair from the dropdown menu, if available. Selecting a known pair can automatically provide the appropriate forward and reverse primer sequences.</HelpListItem>
              <HelpListItem>If needed, enter or edit the Forward Primer (5′ → 3′) sequence.</HelpListItem>
              <HelpListItem>Enter or edit the Reverse Primer (5′ → 3′) sequence.</HelpListItem>
            </HelpOrderedList>
            <HelpCallout variant="note" title="Note">Enter primer sequences in the 5′ → 3′ direction. Use the primer sequences from the experimental protocol or library-preparation method used to generate your data rather than estimating them from the sequencing reads.</HelpCallout>
            <HelpBody>Use “Reverse Complement” for either primer if you need to convert the entered sequence to its reverse-complement orientation.</HelpBody>
          </HelpListItem>
          <HelpListItem>Review the selected sequencing kit and the duplex, adapter-trimming, and primer-trimming options.</HelpListItem>
          <HelpListItem>Click “Submit Job”.</HelpListItem>
          <HelpListItem>Under “View Result”, examine the plots and tables to examine the read length and quality of your sample—you will need this information when performing the filtering step.</HelpListItem>
        </HelpOrderedList>
        <HelpCallout variant="tip" title="Review the PRONAME Import results before filtering" id="purple-line-nanopore-proname-tip">
          <HelpBody>
            PRONAME Import generates read length-versus-quality plots that show the distribution of your Nanopore reads. Read length is plotted against sequence quality, allowing you to see where most reads fall and to identify unusually short, long, or low-quality reads. If your dataset contains duplex reads, PRONAME can generate separate views for simplex, duplex, and combined reads. Use these plots to help choose the Minimum Read Length, Maximum Read Length, and Quality Score Threshold in the Filter Reads step.
          </HelpBody>
          <HelpBody>
            PRONAME also generates a read distribution table showing the number of simplex and, when present, duplex reads for each sample. Review this table to see how sequencing depth varies among samples and whether you have enough duplex reads to consider analyzing them separately. Large differences in read counts among samples are also worth noting before filtering, because later filtering may reduce some samples more than others.
          </HelpBody>
          <HelpBody>
            For amplicon data (e.g. DNA amplified by PCR), compare the main read-length distribution with the expected amplicon size from your primer set. A strong concentration of reads near the expected size is generally what you want to retain in the next step.
          </HelpBody>
        </HelpCallout>
        <HelpBody>
          Once your job has completed, click “Set as Primary” to indicate that PRONAME output should be used for downstream analysis. Alternatively, you may rerun this step with different parameters (e.g. trim or primer settings) and choose a subsequent completed job to use in the rest of the workflow.
        </HelpBody>
        <HelpBody>
          When the PRONAME Import job is complete, review the results before continuing to Filter Reads. The read-quality and length information generated during this step will help guide the filtering choices made in the next part of the workflow.
        </HelpBody>
      </HelpSubsection>
      <HelpSubsection title="Filter Reads" id="purple-line-nanopore-filter">
        <HelpBody>
          Filter Reads removes sequences that do not meet the length and quality requirements you specify. Filtering helps remove unusually short or long reads and lower-quality sequences before PRONAME groups and refines the reads. Use the results from PRONAME Import, especially the read length and quality information, to guide your choices.
        </HelpBody>
        <HelpOrderedList>
          <HelpListItem>Under “Data Type”, select the type of Nanopore reads you want to filter. Choose “Simplex” for standard reads generated from a single DNA strand. If duplex reads are available in your project, select the appropriate duplex option when you want to analyze those reads.</HelpListItem>
          <HelpListItem>Under “Minimum Read Length”, enter the shortest read length, in bases, that you want to retain. Reads shorter than this value will be removed.</HelpListItem>
          <HelpListItem>Under “Maximum Read Length”, enter the longest read length, in bases, that you want to retain. Reads longer than this value will be removed.</HelpListItem>
          <HelpListItem>Under “Quality Score Threshold”, enter the minimum quality score required for a read to be retained. Reads with quality scores below this threshold will be removed.</HelpListItem>
          <HelpListItem>Review the selected filtering parameters, then click “Submit Job”.</HelpListItem>
        </HelpOrderedList>
        <HelpCallout variant="tip" title="Use read length, quality, and read type to guide filtering" id="purple-line-nanopore-filter-tip">
          <HelpBody>
            Consider whether your reads are simplex or duplex. A simplex read is generated by sequencing one strand of a DNA molecule and is the standard read type produced by most Nanopore sequencing workflows. For most datasets, Simplex will therefore be the appropriate choice. A duplex read is produced when both strands of the same DNA molecule are sequenced and their information is combined, resulting in substantially higher read accuracy. Duplex reads are available only with compatible sequencing strategies and generally represent a smaller portion of the total reads. If your run contains sufficient duplex data, PRONAME allows you to analyze Duplex reads alone or, where appropriate, both simplex and duplex reads.
          </HelpBody>
          <HelpBody>
            Choose an appropriate read-length range. For amplicon sequencing, the primer pair defines the DNA region being amplified, so you should usually have a good estimate of the expected amplicon length. Use Minimum Read Length and Maximum Read Length to retain reads reasonably close to that expected size. Reads that are much shorter may represent incomplete sequences, while reads that are much longer may represent unintended amplification products or other unwanted sequence. Avoid making the range unnecessarily narrow, since some natural variation in read length may be expected.
          </HelpBody>
          <HelpBody>
            Use the observed quality-score distribution to help choose the Quality Score Threshold. Increasing the threshold retains higher-quality reads but removes more data, while lowering it retains more reads but may also retain sequences containing more errors. The goal is to remove clearly unsuitable reads without unnecessarily discarding useful sequence data.
          </HelpBody>
          <HelpBody>
            Review the read-length and quality plots generated by PRONAME Import before choosing these settings. The goal is to remove reads that are clearly inconsistent with the expected amplicon or are of poor quality while retaining enough useful reads for PRONAME to generate reliable consensus sequences.
          </HelpBody>
        </HelpCallout>
        <HelpCallout variant="tip" title="Understanding Q scores" id="purple-line-nanopore-qscore-tip">
          <HelpBody>
            A Q score is a measure of confidence in a DNA base call: higher Q scores indicate a lower expected error rate. Read quality depends on sequencing chemistry, basecalling model, and read type. Use the quality distribution of your own dataset to guide filtering. Nanopore reads are inherently noisier than typical Illumina reads, so it is normal to see lower quality scores than what you may see in Illumina data.
          </HelpBody>
          <HelpBody>
            Avoid setting the Quality Score Threshold too stringently. A very high cutoff may remove a large fraction of otherwise useful Nanopore reads and leave too little data for PRONAME to build accurate consensus sequences. Use the quality distribution from PRONAME Import to choose a threshold that removes clearly poor-quality reads while retaining enough data for downstream refinement.
          </HelpBody>
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="Refine Reads" id="purple-line-nanopore-refine-reads">
        <HelpBody>
          Refine Reads groups similar Nanopore reads and uses the reads within each group to generate a more accurate consensus sequence. PRONAME then polishes these consensus sequences and removes likely chimeric sequences before preparing the results for downstream analysis.
        </HelpBody>
        <HelpOrderedList>
          <HelpListItem>Under “Clustering Percent Identity”, select the sequence similarity threshold that will be used to group related reads into clusters.</HelpListItem>
          <HelpListItem>Under “Chimera Database”, select the reference database that is appropriate for the DNA region being analyzed.</HelpListItem>
          <HelpListItem>Under “Clustering Method”, select the method that will be used to group similar reads.</HelpListItem>
          <HelpListItem>Under “Medaka Model”, select the model that corresponds to the Nanopore sequencing chemistry and basecalling model used to generate your reads.</HelpListItem>
          <HelpListItem>Under “Minimum Reads Per Cluster”, enter the minimum number of reads that must be present for a cluster to be retained.</HelpListItem>
          <HelpListItem>Under “Select Metadata File”, select the validated metadata file associated with your project.</HelpListItem>
          <HelpListItem>Review the selected parameters, then click “Submit Job”.</HelpListItem>
        </HelpOrderedList>
        <HelpCallout variant="tip" title="Understanding Refine Reads settings" id="purple-line-nanopore-refine-tip">
          <HelpBody>
            <strong>Clustering Percent Identity</strong> determines how similar reads must be to be placed in the same cluster. For example, a value of 0.97 corresponds to 97% sequence identity. Increasing the value creates more narrowly defined clusters and can help preserve differences among closely related sequences. Lower values create broader clusters and may combine sequences that contain more variation. The best value depends on the marker and organisms being studied; very high thresholds can also create more, smaller clusters and increase processing time.
          </HelpBody>
          <HelpBody>
            <strong>Chimera Database</strong> provides reference sequences that PRONAME uses when identifying and removing likely chimeras—artificial sequences that can form during PCR when portions of different DNA molecules become joined. Choose a database appropriate for the marker you sequenced. For example, Greengenes2 (16S Full-Length) is appropriate when analyzing full-length bacterial and archaeal 16S rRNA sequences.
          </HelpBody>
          <HelpBody>
            <strong>Clustering Method</strong> determines which program PRONAME uses to group similar reads. VSEARCH provides accurate clustering and works well for small to medium-sized datasets. MMseqs2, when available, is much faster for large datasets but may provide slightly different clustering results. VSEARCH is the default method in PRONAME.
          </HelpBody>
          <HelpBody>
            <strong>Medaka Model</strong> tells Medaka which Nanopore sequencing and basecalling conditions produced your data so that it can appropriately polish the consensus sequences. Select the model that matches your flow-cell chemistry, pore type, sequencing speed, and basecalling model. For example, “R10.4.1 · E8.2 · 400bps · SUP · v5.2.0” corresponds to R10.4.1/E8.2 data basecalled with the indicated SUP model. Do not select a model simply because it is newer; it should match how your reads were generated.
          </HelpBody>
          <HelpBody>
            <strong>Minimum Reads Per Cluster</strong> determines how many related reads must support a cluster before it is retained. A value of 2 removes clusters represented by only a single read. Increasing this value requires stronger read support and may remove clusters caused by sequencing errors, but setting it too high can also remove genuine sequences from rare organisms. PRONAME uses 2 as its default setting for removing singletons.
          </HelpBody>
          <HelpBody>
            <strong>Metadata File</strong> connects the refined sequence data with the sample information you added under Manage. Select the validated metadata file for the project so that the resulting features can be associated with the correct samples in later diversity and taxonomic analyses.
          </HelpBody>
        </HelpCallout>
      </HelpSubsection>
      <AlphaRarefaction idPrefix="purple-line-nanopore" noun="sequences" useObservations />
    </HelpSubsection>
  );
}

function Refine() {
  const [tabValue, setTabValue] = useState(0);
  return (
    <HelpSection title="Refine" id="purple-line-refine-section">
      <HelpBody>
        Process and prepare the sequence data for downstream analyses. Illumina and Nanopore projects use different tools at this stop.
      </HelpBody>
      <HelpTabs
        headingId="purple-line-refine"
        heading="Refine — Process and prepare sequence data"
        value={tabValue}
        onChange={setTabValue}
        hashToTab={purpleLineRefineHashToTab}
        hashToHeading={purpleLineRefineHashToHeading}
      >
        <HelpTab label="Illumina"><RefineIllumina /></HelpTab>
        <HelpTab label="Nanopore"><RefineNanopore /></HelpTab>
      </HelpTabs>
    </HelpSection>
  );
}

function Analyze() {
  return (
    <HelpSection title="Analyze — Examine sample taxonomy and diversity" id="purple-line-analyze">
      <HelpBody>
        At the Analyze stop, you will use the refined sequence data to identify the organisms represented in your samples and compare diversity among samples or groups. Begin with Core Metrics, where you will select an appropriate taxonomic classifier and specify the sampling depth to use for the analysis.
      </HelpBody>
      <HelpSubsection title="Core Metrics" id="purple-line-core-metrics">
        <HelpOrderedList>
          <HelpListItem>Click “Core Metrics”.</HelpListItem>
          <HelpListItem>Under “Select Classifier”, choose the classifier that is appropriate for your sequence data.</HelpListItem>
        </HelpOrderedList>
        <HelpBody>
          A taxonomic classifier uses reference data and taxonomic labels to assign sequence features to taxonomic groups. Choose one appropriate for the marker and region sequenced. For example, 16S data should be analyzed with a 16S classifier, while COI data should be analyzed with a COI classifier.
        </HelpBody>
        <HelpSubsection title="Currently available classifiers" id="purple-line-classifiers">
          <HelpList>
            <HelpListItem><strong>Greengenes2 (full length)</strong> — For full-length 16S rRNA sequences from bacteria and archaea. Greengenes2 is a newer microbial reference database that incorporates full-length 16S sequences and genome-based taxonomic information.</HelpListItem>
            <HelpListItem><strong>Greengenes (515F/806R)</strong> — For bacterial and archaeal 16S rRNA data generated from the region targeted by the commonly used 515F/806R primers.</HelpListItem>
            <HelpListItem><strong>SILVA (16S/18S rRNA)</strong> — For 16S or 18S ribosomal RNA data. SILVA contains ribosomal RNA reference sequences and can be used for a broad range of bacterial, archaeal, and eukaryotic samples.</HelpListItem>
            <HelpListItem><strong>rbcL (experimental)</strong> — For data generated using the rbcL barcode, a commonly used marker for plants and other photosynthetic organisms. This classifier is experimental.</HelpListItem>
            <HelpListItem><strong>COI (experimental)</strong> — For data generated using the mitochondrial COI barcode, which is commonly used for animals and many biodiversity studies. This classifier is experimental.</HelpListItem>
            <HelpListItem><strong>BOLD COI (experimental)</strong> — For COI data using reference sequences derived from the Barcode of Life Data System (BOLD), a large database of DNA barcode records used primarily for animal identification. This classifier is experimental.</HelpListItem>
            <HelpListItem><strong>UNITE v10 (ITS)</strong> — For ITS sequence data, especially studies of fungi. UNITE provides curated ITS reference sequences for taxonomic identification.</HelpListItem>
            <HelpListItem><strong>refSeq 207 (Full, GROND)</strong> — A full-length classifier based on NCBI RefSeq Release 207. RefSeq provides a curated collection of reference sequences from many organisms. Use this classifier when your project or protocol specifies this RefSeq-based reference set.</HelpListItem>
            <HelpListItem><strong>r-EGEN-B (Full - 16S–ITS–23S)</strong> — A full-length reference classifier provided in Purple Line. Use this option when your sequencing protocol or project specifically calls for the r-EGEN-B reference set.</HelpListItem>
            <HelpListItem><strong>Fish (12S, experimental)</strong> — A fish-focused classifier for mitochondrial 12S/S12 marker data, commonly used for fish eDNA and metabarcoding studies. This classifier is experimental.</HelpListItem>
          </HelpList>
          <HelpCallout variant="note" title="Note">
            Choosing the correct classifier is important. A classifier designed for a different DNA region will not provide meaningful taxonomic assignments. Even with the correct classifier, some ASVs may only be identified to a broader group such as genus or family because taxonomic resolution depends on the marker and the sequences available in the reference database.
          </HelpCallout>
        </HelpSubsection>
        <HelpSubsection title="Choose a sampling depth" id="purple-line-sampling-depth">
          <HelpOrderedList>
            <HelpListItem>Under “Sampling depth”, enter the number of sequences that should be sampled from each sample for the Core Metrics analysis.</HelpListItem>
            <HelpListItem>Confirm that the selected classifier matches the marker used to generate your sequence data and that the Sampling depth is appropriate for your samples.</HelpListItem>
            <HelpListItem>Click “Submit Job”.</HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="note" title="Note">
            Use your Alpha Rarefaction Plot and the sample counts from your previous analyses to guide this choice. In general, choose a depth where the rarefaction curves have begun to level off while still retaining enough samples for meaningful comparisons. A sample containing fewer sequences than the selected sampling depth cannot be included in the analysis. Consider your metadata as well: avoid choosing a depth that removes many samples from one particular treatment, location, or other experimental group.
          </HelpCallout>
        </HelpSubsection>
        <HelpBody>When the job is complete, review the Core Metrics results before continuing with additional analyses.</HelpBody>
        <HelpSubsection title="Review Core Metrics results" id="purple-line-review-core-metrics">
          <HelpBody>
            When the Core Metrics job is complete, use the “View Result” menu to explore measures of alpha diversity and beta diversity. Alpha diversity describes diversity within an individual sample, while beta diversity compares the composition of communities between samples. Core Metrics calculates several commonly used measures so you can examine different aspects of diversity.
          </HelpBody>
          <HelpSubsection title="Alpha Diversity" id="purple-line-alpha-diversity">
            <HelpBody>
              Alpha diversity describes the diversity present within each sample. The available results use four different measures of diversity. For each measure, Correlation examines relationships between diversity and numeric metadata, while Group Significance compares diversity among groups defined by categorical metadata, such as treatment, location, or sample type.
            </HelpBody>
            <HelpList>
              <HelpListItem><strong>Pielou's Evenness Correlation</strong> — Examines whether evenness changes with numeric metadata. Pielou's Evenness describes how evenly sequences are distributed among the features in a sample. A community dominated by only a few features has lower evenness than one in which features occur at more similar abundances.</HelpListItem>
              <HelpListItem><strong>Pielou's Evenness Group Significance</strong> — Compares Pielou's Evenness among groups defined by categorical metadata.</HelpListItem>
              <HelpListItem><strong>Faith's Phylogenetic Diversity Correlation</strong> — Examines whether phylogenetic diversity changes with numeric metadata. Faith's Phylogenetic Diversity considers not only how many features are present, but also how evolutionarily different those features are.</HelpListItem>
              <HelpListItem><strong>Faith's Phylogenetic Diversity Group Significance</strong> — Compares Faith's Phylogenetic Diversity among groups defined by categorical metadata.</HelpListItem>
              <HelpListItem><strong>Observed Features Correlation</strong> — Examines whether the number of observed features, such as ASVs, changes with numeric metadata. Observed Features is a straightforward measure of richness.</HelpListItem>
              <HelpListItem><strong>Observed Features Group Significance</strong> — Compares the number of observed features among groups defined by categorical metadata.</HelpListItem>
              <HelpListItem><strong>Shannon's Diversity Index Correlation</strong> — Examines whether Shannon diversity changes with numeric metadata. The Shannon index considers both the number of features present and how evenly they are represented.</HelpListItem>
              <HelpListItem><strong>Shannon's Diversity Index Group Significance</strong> — Compares Shannon diversity among groups defined by categorical metadata.</HelpListItem>
            </HelpList>
          </HelpSubsection>
          <HelpSubsection title="Beta Diversity" id="purple-line-beta-diversity">
            <HelpBody>
              Beta diversity describes how different the biological communities are between samples. Purple Line provides several distance measures and visualizations. Bray-Curtis and Jaccard compare samples without using evolutionary relationships, while UniFrac also considers relationships among features on a phylogenetic tree.
            </HelpBody>
          </HelpSubsection>
          <HelpSubsection title="Emperor plots" id="purple-line-emperor">
            <HelpBody>
              Emperor plots provide an interactive visualization of the differences among samples using Principal Coordinates Analysis (PCoA). Each point represents a sample. Samples plotted closer together have more similar communities according to the selected distance measure, while samples farther apart are more different. Use the metadata controls within the plot to color or otherwise examine samples according to experimental groups or other sample characteristics.
            </HelpBody>
            <HelpList>
              <HelpListItem><strong>Bray-Curtis Distance Emperor</strong> — Compares samples using both the features present and their abundances. Samples with similar features at similar abundances will tend to appear closer together.</HelpListItem>
              <HelpListItem><strong>Jaccard Distance Emperor</strong> — Compares samples based on which features are present or absent, without considering how abundant each feature is.</HelpListItem>
              <HelpListItem><strong>Unweighted UniFrac Distance Emperor</strong> — Compares samples using the presence or absence of features while also considering their evolutionary relationships.</HelpListItem>
              <HelpListItem><strong>Weighted UniFrac Distance Emperor</strong> — Considers both the evolutionary relationships among features and their abundances. Abundant features therefore have more influence on the calculated differences between samples.</HelpListItem>
            </HelpList>
            <HelpCallout variant="tip" title="Interpreting PCoA Plots" id="purple-line-pcoa-tip">
              Look for clustering or separation of samples, then use your metadata to ask whether those patterns correspond to treatments, environments, sample types, or other variables. Visual separation alone does not demonstrate that groups are statistically different.
            </HelpCallout>
          </HelpSubsection>
          <HelpSubsection title="Bioenv results" id="purple-line-bioenv">
            <HelpBody>
              Bioenv asks whether differences in numeric metadata variables correspond to differences in community composition. It searches for the metadata variables, or combinations of variables, whose patterns most closely match the biological distances among samples. See the QIIME 2 Documentation for additional information.
            </HelpBody>
            <HelpList>
              <HelpListItem><strong>Bray-Curtis Distance Bioenv</strong> — Examines which numeric metadata variables are most closely associated with differences among samples measured using Bray-Curtis distance.</HelpListItem>
              <HelpListItem><strong>Unweighted UniFrac Distance Bioenv</strong> — Examines which numeric metadata variables are most closely associated with phylogenetic differences among samples measured using Unweighted UniFrac distance.</HelpListItem>
            </HelpList>
            <HelpCallout variant="note" title="Note">
              Because Bioenv uses numeric metadata, categorical fields such as treatment names or sample types are not included in this analysis. Samples with missing values for the numeric metadata being evaluated may also be omitted.
            </HelpCallout>
          </HelpSubsection>
        </HelpSubsection>
      </HelpSubsection>
      <HelpSubsection title="Taxonomic Diversity" id="purple-line-taxonomic-diversity">
        <HelpBody>
          Under “Taxonomic Diversity”, use the “View Result” menu to explore how the ASVs in your samples were assigned to taxonomic groups.
        </HelpBody>
        <HelpList>
          <HelpListItem><strong>Taxonomic Diversity Bar Plots</strong> — Displays the relative abundance of taxonomic groups in each sample as stacked bar plots. Use the controls in the visualization to examine the data at different taxonomic levels and to compare the composition of samples or groups defined by your metadata. These plots are useful for seeing which taxonomic groups are most abundant and how community composition varies among samples.</HelpListItem>
          <HelpListItem><strong>Taxonomic Diversity Taxonomy</strong> — Displays the taxonomic assignments for the sequence features identified in your data. Use this result to examine which kingdom, phylum, class, order, family, genus, or species assignments were made for individual ASVs.</HelpListItem>
        </HelpList>
        <HelpCallout variant="note" title="Note">
          Taxonomic assignments depend on the DNA marker and classifier used. Some ASVs may only be classified to a broader taxonomic level, while others may remain unclassified. The presence of a species-level name does not necessarily mean that the sequence provides an unambiguous species identification.
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="Differential Abundance" id="purple-line-differential-abundance">
        <HelpBody>
          Differential Abundance allows you to investigate whether particular taxonomic groups differ in abundance among groups of samples. The groups available for comparison are taken from the metadata associated with your project.
        </HelpBody>
        <HelpOrderedList>
          <HelpListItem>Click “Differential Abundance”.</HelpListItem>
          <HelpListItem>Under “Group By”, review the available metadata categories.</HelpListItem>
          <HelpListItem>Use the checkboxes to select one or more metadata parameters that define the groups you want to compare. For example, depending on your metadata, you might compare samples by treatment, collection site, sample type, or another experimental variable.</HelpListItem>
          <HelpListItem>
            Under “Level of Taxonomy”, select the taxonomic level at which you want to perform the comparison:
            <HelpOrderedList>
              <HelpListItem>Kingdom</HelpListItem>
              <HelpListItem>Phylum</HelpListItem>
              <HelpListItem>Class</HelpListItem>
              <HelpListItem>Order</HelpListItem>
              <HelpListItem>Family</HelpListItem>
              <HelpListItem>Genus</HelpListItem>
              <HelpListItem>Species</HelpListItem>
            </HelpOrderedList>
          </HelpListItem>
        </HelpOrderedList>
        <HelpBody>
          Choosing a broader level, such as Phylum, combines sequences into relatively large taxonomic groups. Choosing Genus or Species provides a more detailed comparison, but only when the marker and reference classifier provide reliable assignments at that level.
        </HelpBody>
        <HelpCallout variant="note" title="Note">
          Selecting Species does not mean that every ASV in your dataset has been identified to species. Taxonomic resolution depends on the DNA region sequenced, sequence quality, and the reference database used. Features that cannot be confidently classified to the selected level may remain unclassified or have only a higher-level assignment.
        </HelpCallout>
        <HelpBody>Review your Group By and Level of Taxonomy selections, then click “Submit Job”.</HelpBody>
        <HelpSubsection title="Review Differential Abundance results" id="purple-line-differential-results">
          <HelpBody>
            When the Differential Abundance job is complete, use “View Result” to examine the available outputs. These views provide different ways to explore which taxonomic groups differ among the sample groups selected from your metadata.
          </HelpBody>
          <HelpList>
            <HelpListItem><strong>Heatmap</strong> — Displays patterns of abundance across samples or groups using color intensity. Use the heatmap to look for taxa that are relatively more or less abundant in particular groups and to identify broader patterns across many taxa at once.</HelpListItem>
            <HelpListItem><strong>Barplot</strong> — Displays the estimated differences in abundance for taxa across the groups being compared. These plots are especially useful for seeing the direction and size of differences between groups. In QIIME 2 differential abundance outputs, bar plots commonly display log-fold changes relative to a reference group.</HelpListItem>
            <HelpListItem><strong>ANCOM</strong> — Displays results from Analysis of Composition of Microbiomes (ANCOM), a method designed to identify taxa whose relative abundances differ among groups while accounting for the compositional nature of sequencing data. Use this result to identify taxa that show evidence of differential abundance among the groups defined by your metadata.</HelpListItem>
            <HelpListItem><strong>Differentials</strong> — Provides the underlying statistical results from the differential abundance analysis. Depending on the analysis, these results can include measures such as estimated fold change, uncertainty, and statistical significance. QIIME 2 differential-abundance tables can include log-fold change, standard error, p-values, adjusted q-values, and related statistics.</HelpListItem>
          </HelpList>
          <HelpCallout variant="note" title="Note">
            Differential abundance results should be interpreted together with your experimental design, metadata, and taxonomic assignments. A large apparent difference does not by itself establish a meaningful biological effect; also consider the consistency of the pattern across samples and the statistical evidence reported by the analysis.
          </HelpCallout>
        </HelpSubsection>
      </HelpSubsection>
    </HelpSection>
  );
}

export function PurpleLine() {
  return (
    <HelpSection title="DNA Subway 2.0 — Purple Line" id="purple-line">
      <HelpSubsection title="Introduction" id="purple-line-intro">
        <HelpBody>
          The DNA Subway Purple Line is used to analyze amplicon sequencing data from metabarcoding, microbiome, and environmental DNA (eDNA) studies. Purple Line implements a classroom-friendly workflow using QIIME 2, a collection of bioinformatics tools for analyzing marker-gene, or amplicon, sequence data.
        </HelpBody>
        <HelpBody>
          Metabarcoding uses high-throughput DNA sequencing to analyze many DNA sequences from a complex sample. For example, DNA isolated from soil, water, or a microbial community can contain genetic material from many different organisms. A selected DNA region—such as 16S rRNA, ITS, COI, or another marker—is amplified and sequenced. By comparing the resulting sequences, Purple Line can help you characterize the organisms represented in a sample and examine differences in biological diversity among samples or experimental conditions.
        </HelpBody>
        <HelpBody>
          DNA Subway 2.0 expands the Purple Line to support Oxford Nanopore sequencing data as well as Illumina sequencing data. The tools and analyses available within Purple Line depend in part on the type of sequencing data used. Throughout the workflow, Purple Line provides additional context and help to guide you through processing sequence data, identifying taxonomic groups, and comparing biological communities.
        </HelpBody>
        <HelpCallout variant="note" title="Note">
          The Purple Line provides a simplified interface to selected QIIME 2 tools and workflows. It does not include every feature or analysis available in QIIME 2. See the QIIME 2 website and official documentation.
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="Overview" id="purple-line-overview">
        <HelpBody>When creating a Purple Line project, select Illumina (Single-end or Paired-end) or Nanopore as the type of sequence data.</HelpBody>
        <HelpBody><strong>The Illumina sequencing workflow consists of three major stops:</strong></HelpBody>
        <HelpOrderedList>
          <HelpListItem><strong>Manage</strong> — Upload or import sequence data and add a properly formatted metadata file.</HelpListItem>
          <HelpListItem><strong>Refine</strong> — Process sequence data using Demultiplex, DADA2, and Alpha Rarefaction.</HelpListItem>
          <HelpListItem><strong>Analyze</strong> — Examine and compare samples using Core Metrics and Differential Abundance tools.</HelpListItem>
        </HelpOrderedList>
        <HelpBody><strong>The Nanopore sequencing workflow consists of three major stops:</strong></HelpBody>
        <HelpOrderedList>
          <HelpListItem><strong>Manage</strong> — Import or upload basecalled Nanopore sequence data and add a properly formatted metadata file.</HelpListItem>
          <HelpListItem><strong>Refine</strong> — Process sequence data using PRONAME Import, Filter Reads, Refine Reads, and Alpha Rarefaction.</HelpListItem>
          <HelpListItem><strong>Analyze</strong> — Examine and compare samples using Core Metrics and Differential Abundance tools.</HelpListItem>
        </HelpOrderedList>
      </HelpSubsection>
      <Manage />
      <Refine />
      <Analyze />
    </HelpSection>
  );
}
