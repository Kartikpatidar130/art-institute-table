import { DataTable } from 'primereact/datatable';
import { Paginator } from 'primereact/paginator';
import { Column } from 'primereact/column';
import { useState, useEffect } from 'react'
import SelectionHeader from './SelectionHeader';


const ArtTable = () => {
    const [overlayValue, setOverlayValue] = useState<number>(0)
    const [selectItem, setSelectItem] = useState(0)
    const [page, setPage] = useState(1);
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(12);
    const [data, setData] = useState<any[]>([]);
    const [paginationData, setPaginationData] = useState({
        limit: 12,
        total: 0,
        total_pages: 0,
        offset: 2,
        current_page: 1,
        next_url: null,
        prev_url: null
    })

    // console.log(overlayValue)
    const fetchPageByUrl = async (api_url: string) => {
        try {
            const res = await fetch(api_url);
            const jsonData = await res.json();
            // console.log(jsonData)
            // console.log(jsonData.data)
            setPaginationData({
                total: jsonData.pagination.total,
                total_pages: jsonData.pagination.total_pages,
                limit: jsonData.pagination.limit,
                offset: jsonData.pagination.offset,
                current_page: jsonData.pagination.current_page,
                next_url: jsonData.pagination.next_url,
                prev_url: jsonData.pagination.prev_url
            });
            setRows(jsonData.pagination.limit);
            setFirst(jsonData.pagination.offset);

            setData(jsonData.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchPageByUrl(`https://api.artic.edu/api/v1/artworks?page=${page}`);
    }, [page]);

    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    useEffect(() => (
        setSelectItem(selectedIds.length)
    ), [selectedIds])

    const columns = [
        { field: "title", headerTitle: "TITLE" },
        { field: "place_of_origin", headerTitle: "PLACE OF ORIGIN" },
        { field: "artist_display", headerTitle: "ARTIST" },
        { field: "inscriptions", headerTitle: "INSCRIPTIONS" },
        { field: "date_start", headerTitle: "START DATE" },
        { field: "date_end", headerTitle: "END DATE" }
    ];
    // console.log(selectedIds)
    // console.log(paginationData)

    useEffect(() => {
        const selectRows = (num: number) => {
            if (num <= 0) return;
            const unselectedRows = data.filter(d => !selectedIds.includes(d.id));
            const rowsToSelect = unselectedRows.slice(0, num).map(r => r.id);

            setSelectedIds(prev => [...prev, ...rowsToSelect]);
        };

        selectRows(overlayValue); 
    }, [overlayValue]);


    return (
        <div style={{ padding: "20px" }}>
            <h1
                style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    backgroundColor: '#1976d2',
                    color: 'white',
                    padding: '6px 14px',
                    borderRadius: '20px',
                    display: 'inline-block',
                    boxShadow: '0 4px 10px rgba(25,118,210,0.3)'
                }}
            >
                Page {paginationData.current_page}
            </h1>
            <div style={{ padding: '5px', fontSize: '20px' }}>Selected : <span>{selectItem}</span> rows</div>

            <div style={{ position: "relative" }}>
                <DataTable
                    tableStyle={{ minWidth: '50rem' }}
                    value={data}
                    selection={data.filter(d => selectedIds.includes(d.id))}
                    onSelectionChange={(e) => {
                        const currentPageIds = data.map(d => d.id);
                        const newSelectedIds = e.value.map(row => row.id);

                        setSelectedIds(prev => {
                            const filteredPrev = prev.filter(id => !currentPageIds.includes(id));
                            return [...filteredPrev, ...newSelectedIds];

                        });
                    }}
                    dataKey="id"
                    selectionMode="checkbox"

                >
                    <Column
                        selectionMode="multiple" style={{ width: '3em' }}
                        header={
                            <SelectionHeader setOverlayValue={setOverlayValue} />
                        } />
                    {columns.map((col) => (
                        <Column
                            key={col.field}
                            field={col.field}
                            header={col.headerTitle}
                            body={row => row[col.field] ?? "NA"}
                            style={{ color: 'black' }}
                            headerStyle={{
                                textAlign: 'start',
                                fontWeight: 'bold',
                                color: 'gray'
                            }}
                        />
                    ))}
                </DataTable>

            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0 30px',
                boxShadow: '0 6px 8px rgba(0, 0, 0, 0.2)' 
            }}>
                <p>{`Showing ${paginationData.offset} to ${paginationData.offset + paginationData.limit} of ${paginationData.total}`} </p>
                <Paginator
                    first={first}
                    rows={rows}
                    totalRecords={paginationData.total}
                    className="custom-paginator"
                    onPageChange={(e) => {
                        setPage(e.page + 1);
                        setFirst(e.first);
                        setRows(e.rows);
                    }}
                />
            </div>

        </div>
    )
}

export default ArtTable
