import React, { useEffect, useState } from "react";
import { db } from "../../db";
import api from "../../axios";
import TanStackTable from "../../TanStackTable";
import { useNavigate } from 'react-router-dom';
import {
    Card,
    CardBody,
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    SimpleGrid,
    Td,
    Box,
    useToast
} from "@chakra-ui/react";
import { Link as ChakraLink } from '@chakra-ui/react';
import { useTranslation } from "react-i18next";
import { USER_ADD_PATH, USER_EDIT_PATH } from "../../router";
import { EditIcon, DeleteIcon } from '@chakra-ui/icons';
import Swal from 'sweetalert2';

export default function UserList() {
    const [data, setData] = useState([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [pageIndex, setPageIndex] = useState(0);
    const pageSize = 10;
    const [pageCount, setPageCount] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const { t } = useTranslation();
    const navigate = useNavigate();
    const toast = useToast(); 

    // Fetch data whenever page or search changes
    // assumes: pageIndex, pageSize, globalFilter, setData, setPageCount, setIsLoading are in scope
    const fetchUsers = async () => {
        try {
            setIsLoading(true);

            // If the browser is offline, read directly from IndexedDB
            if (!navigator.onLine) {
                const localUsers = await db.users.toArray();
                setData(localUsers);
                setPageCount(Math.ceil(localUsers.length / pageSize));
                return;
            }

            // Browser online: request server data with pagination & filter
            const res = await api.get("/superadmin/users", {
                params: {
                    page: pageIndex + 1, // TanStack Table pages are 0-based
                    per_page: pageSize,
                    search: globalFilter || "",
                },
            });

            const users = res.data?.data?.data || [];
            const total = res.data?.data?.total || users.length;

            // Update table
            setData(users);
            setPageCount(Math.ceil(total / pageSize));

            // Update offline cache (clear first to avoid stale rows)
            await db.users.clear();
            await db.users.bulkAdd(
                users.map((u) => ({ ...u, isSynced: true }))
            );
        } catch (err) {
            console.error("fetchUsers error:", err);
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        fetchUsers();
    }, [pageIndex, globalFilter]);

    const deletePlan = async (id) => {
        
        const result = await Swal.fire({
        title: 'Are you sure?',
        text: 'Data will be deleted.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, Delete!',
        });

        if (result.isConfirmed) {
        try {
            await api.delete(`superadmin/users/${id}`);
            toast({
                position: 'bottom-right',
                title: 'Data deleted successfully',
                status: 'success',
                duration: 3000,
                isClosable: true,
            });

            fetchUsers();

        } catch (error) {
            console.log(error);
            toast({
                position: 'bottom-right',
                title: 'Error deleting data',
                description: error.response?.data?.message || 'Something went wrong.',
                status: 'error',
                duration: 3000,
                isClosable: true,
            });
        }
        }
    };
    const columns = [
        { header: "ID", accessorKey: "id" },
        { header: "Name", accessorKey: "name" },
        { header: "Email", accessorKey: "email" },
        {
            header: "Actions",
            cell: ({ row }) => (
                <>
                    <Box display="flex" gap={2}>
                    <ChakraLink
                        border="1px solid black"
                        padding={2}
                        borderRadius="md"
                        onClick={() => navigate(USER_EDIT_PATH(row.original.id))}
                    >
                    <EditIcon />
                    </ChakraLink>
    
                    <ChakraLink
                        border="1px solid black"
                        padding={2}
                        borderRadius="md"
                        cursor="pointer"
                        onClick={() => deletePlan(row.original.id)}
                    >
                        <DeleteIcon color="red.500" />
                    </ChakraLink>
                    </Box>
                </>
            ),
        },
    ];

    return (
        <>
            {/* Breadcrumb */}
            <Card mb={5}>
                <CardBody>
                    <Breadcrumb fontSize={{ base: "sm", md: "md" }}>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="#">
                                {t("home")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="#">
                                {t("dashboard")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbItem isCurrentPage>
                            <BreadcrumbLink href="#">
                                {t("stats")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                    </Breadcrumb>
                </CardBody>
            </Card>

            <SimpleGrid columns={{ base: 1, md: 1 }} mt={5}>
                <Card>
                    <CardBody>
                        <TanStackTable
                            columns={columns}
                            data={data}
                            globalFilter={globalFilter}
                            setGlobalFilter={setGlobalFilter}
                            pageIndex={pageIndex}
                            pageSize={pageSize}
                            setPageIndex={setPageIndex}
                            pageCount={pageCount}
                            isLoading={isLoading}
                            addURL={USER_ADD_PATH}
                        />
                    </CardBody>
                </Card>
            </SimpleGrid>
        </>
    );
}
