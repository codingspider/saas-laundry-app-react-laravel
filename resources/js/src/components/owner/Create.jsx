import {
    Box,
    Button,
    Card,
    CardHeader,
    CardBody,
    Heading,
    SimpleGrid,
    FormControl,
    FormLabel,
    Input,
    Select,
    Switch,
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    HStack,
    useToast,
    Flex,
} from "@chakra-ui/react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../axios";
import { DASHBOARD_PATH, OWNER_LIST, OWNER_LIST_PATH } from "../../router";
import { Link as ReactRouterLink } from "react-router-dom";
import { Controller } from "react-hook-form";

const Create = () => {
    const { register, handleSubmit, reset, setValue, control } = useForm();
    const { t } = useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const toast = useToast();
    const navigate = useNavigate();
    const [plans, setPlan] = useState([]);
    const [currencies, setCurrency] = useState([]);

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            const res = await api.post("superadmin/owners", data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            reset();

            toast({
                position: "bottom-right",
                title: res.data.message,
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            navigate(`${OWNER_LIST_PATH}`);
        } catch (err) {
            const errorMessage =
                err?.response?.data?.message ||
                err.message ||
                "Something went wrong";
            toast({
                position: "bottom-right",
                title: "Data store failed",
                description: errorMessage,
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const getPlan = async () => {
        const res = await api.get(`superadmin/get/plans`);
        setPlan(res.data.data);
    };
    
    const getCurrency = async () => {
        const res = await api.get(`superadmin/get/currencies`);
        setCurrency(res.data.data);
    };

    useEffect(() => {
        getPlan();
        getCurrency();
    }, []);

    return (
        <>
            {/* Breadcrumb */}
            <Card mb={5}>
                <CardBody>
                    <Breadcrumb fontSize={{ base: "sm", md: "md" }}>
                        <BreadcrumbItem>
                            <BreadcrumbLink
                                as={ReactRouterLink}
                                to={DASHBOARD_PATH}
                            >
                                {t("dashboard")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbItem isCurrentPage>
                            <BreadcrumbLink
                                as={ReactRouterLink}
                                to={OWNER_LIST_PATH}
                            >
                                {t("owner_list")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                    </Breadcrumb>
                </CardBody>
            </Card>

            <Box>
                <Card shadow="md" borderRadius="2xl">
                    <CardHeader>
                        <Flex mb={4} justifyContent="space-between">
                            <Heading size="md">{t("add_owner")}</Heading>
                            <Button
                                colorScheme="teal"
                                as={ReactRouterLink}
                                to={OWNER_LIST_PATH}
                                display={{ base: "none", md: "inline-flex" }}
                                px={4}
                                py={2}
                                whiteSpace="normal"
                                textAlign="center"
                            >
                                {t("owner_list")}
                            </Button>
                        </Flex>
                    </CardHeader>
                    <CardBody>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            {/* Plan Info */}
                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                            >
                                <FormControl isRequired>
                                    <FormLabel>{t("first_name")}</FormLabel>
                                    <Input
                                        {...register("first_name", {
                                            required: true,
                                        })}
                                        placeholder={t("first_name")}
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("last_name")}</FormLabel>
                                    <Input
                                        {...register("last_name", {
                                            required: true,
                                        })}
                                        type="text"
                                        placeholder={t("last_name")}
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("email")}</FormLabel>
                                    <Input
                                        {...register("email", {
                                            required: true,
                                        })}
                                        type="email"
                                        placeholder={t("email")}
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("phone")}</FormLabel>
                                    <Input
                                        {...register("phone", {
                                            required: true,
                                        })}
                                        type="number"
                                        placeholder={t('phone')}
                                    />
                                </FormControl> 

                                <FormControl isRequired>
                                    <FormLabel>{t("password")}</FormLabel>
                                    <Input
                                        {...register("password", {
                                            required: true,
                                        })}
                                        type="password"
                                        placeholder={t("password")}
                                    />
                                </FormControl>

                                
                            </SimpleGrid>

                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                

                                <FormControl isRequired>
                                    <FormLabel>{t("business_name")}</FormLabel>
                                    <Input
                                        {...register("business_name", {
                                            required: true,
                                        })}
                                        placeholder={t("business_name")}
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("currency")}</FormLabel>
                                    <Select
                                        placeholder="Select option"
                                        {...register("currency_id", {
                                            required: true,
                                        })}
                                    >
                                        {currencies.map((cur) => (
                                            <option key={cur.id} value={cur.id}>
                                                {cur.currency} {cur.symbol}
                                            </option>
                                        ))}
                                    </Select>
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("start_date")}</FormLabel>
                                    <Input
                                        {...register("start_date", {
                                            required: true,
                                        })}
                                        type="date"
                                        placeholder={t("start_date")}
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("plan")}</FormLabel>
                                    <Select
                                        placeholder="Select option"
                                        {...register("plan_id", {
                                            required: true,
                                        })}
                                    >
                                        {plans.map((pl) => (
                                            <option key={pl.id} value={pl.id}>
                                                {pl.plan_name}
                                            </option>
                                        ))}
                                    </Select>
                                </FormControl>
                            </SimpleGrid>

                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl mt={4} isRequired>
                                    <FormLabel>{t("status")}</FormLabel>
                                    <Select
                                        {...register("status")}
                                        defaultValue="active"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">
                                            Inactive
                                        </option>
                                    </Select>
                                </FormControl>
                                <HStack spacing={6} align="center">
                                    <FormControl
                                        display="flex"
                                        alignItems="center"
                                    >
                                        <FormLabel mb="0">
                                            {t("send_whatsapp_message")}
                                        </FormLabel>
                                        <Controller
                                            name="send_whatsapp_message"
                                            control={control}
                                            defaultValue={0}
                                            render={({ field }) => (
                                                <Switch
                                                    isChecked={
                                                        field.value === 1
                                                    }
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            e.target.checked
                                                                ? 1
                                                                : 0
                                                        )
                                                    }
                                                />
                                            )}
                                        />
                                    </FormControl>

                                    <FormControl
                                        display="flex"
                                        alignItems="center"
                                    >
                                        <FormLabel mb="0">
                                            {t("send_email_notification")}
                                        </FormLabel>
                                        <Controller
                                            name="send_email_notification"
                                            control={control}
                                            defaultValue={0}
                                            render={({ field }) => (
                                                <Switch
                                                    isChecked={
                                                        field.value === 1
                                                    }
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            e.target.checked
                                                                ? 1
                                                                : 0
                                                        )
                                                    }
                                                />
                                            )}
                                        />
                                    </FormControl>
                                </HStack>
                            </SimpleGrid>

                            <HStack spacing={4} mt={6}>
                                <Button
                                    type="button"
                                    as={ReactRouterLink}
                                    to={OWNER_LIST_PATH}
                                    colorScheme="orange"
                                    flex={1}
                                >
                                    {t("cancel")}
                                </Button>

                                <Button
                                    type="submit"
                                    isLoading={isSubmitting}
                                    loadingText="Saving Data..."
                                    colorScheme="teal"
                                    flex={1}
                                >
                                    {t("save")}
                                </Button>
                            </HStack>
                        </form>
                    </CardBody>
                </Card>
            </Box>
        </>
    );
};

export default Create;
