import employeeIcon from '@ui5/webcomponents-icons/dist/employee.js';
import {
  Avatar,
  ShellBar,
  AnalyticalTable,
  AnalyticalTableColumnDefinition,
  TextAlign,
} from '@ui5/webcomponents-react';
function App() {
  const columns: AnalyticalTableColumnDefinition[] = [
    {
      Header: 'Target Language',
      accessor: 'targetLanguage',
      hAlign: TextAlign.Center,
      disableFilters: true,
      width: 200,
    },
    {
      Header: 'File Name',
      accessor: 'fileName',
      hAlign: TextAlign.Center,
      disableFilters: true,
      width: 200,
    },
    {
      Header: 'Status',
      accessor: 'status',
      hAlign: TextAlign.Center,
      disableFilters: true,
      width: 200,
      aggregate: (_, aggregatedValues: string[]) => {
        const uniqueValues = new Set(aggregatedValues);
        if(uniqueValues.has('not_started'))
          return 'not_started';
        if (uniqueValues.has('in_progress'))
          return 'in_progress';
        return 'finished';
      },
    },
    {
      Header: 'Missing work',
      accessor: 'missingWork',
      hAlign: TextAlign.Center,
      disableFilters: true,
      width: 200,
      Cell: (props) => {
        const isWorkflowFinished =
            props.cell.row.values.status === 'finished';
        return isWorkflowFinished ? 'all finished' : props.value;
      },
      aggregate: 'sum',
    },
  ];

  const data: any[] = [
    {
      targetLanguage: 'pt-BR',
      fileName: 'text1',
      status: 'in_progress',
      missingWork: 5
    },
    {
      targetLanguage: 'pt-BR',
      fileName: 'text2',
      status: 'not_started',
      missingWork: 3
    },
    {
      targetLanguage: 'pt-BR',
      fileName: 'text4',
      status: 'not_started',
      missingWork: 3
    },
    {
      targetLanguage: 'en-US',
      fileName: 'text1',
      status: 'finished',
      missingWork: 3
    },
    {
      targetLanguage: 'en-US',
      fileName: 'text2',
      status: 'finished',
      missingWork: 0
    },
    {
      targetLanguage: 'pt-BR',
      fileName: 'text3',
      status: 'finished',
      missingWork: 3
    },
  ]
  
  return (
    <>
      <ShellBar
        logo={
          <img
            src="https://raw.githubusercontent.com/UI5/webcomponents-react/main/assets/ui5-logo.svg"
            alt={'UI5 Web Components for React logo'}
          />
        }
        primaryTitle="UI5 Web Components for React Template"
        profile={<Avatar icon={employeeIcon} />}
      />
      <AnalyticalTable
        data-testid="projects-table"
        visibleRows={10}
        data={data}
        columns={columns}
        groupable={true}
        sortable={false}
        filterable={true}
        minRows={10}
        reactTableOptions={{
          autoResetGroupBy: false,
          autoResetExpanded: false,
          autoResetHiddenColumns: false,
        }}
      />
    </>
  );
}

export default App;
