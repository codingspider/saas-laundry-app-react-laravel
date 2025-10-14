import React, { useState, useEffect } from "react";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    Select,
    Textarea,
    SimpleGrid,
    Heading,
    Stack,
    Card,
    CardHeader,
    CardBody,
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    HStack,
    useToast,
} from "@chakra-ui/react";
import { Link as ReactRouterLink } from "react-router-dom";
import { DASHBOARD_PATH, OWNER_DASHBOARD_PATH } from "../../router";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import api from "../../axios";

const Setting = () => {
    const { t } = useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, reset, setValue, watch } = useForm();
    const toast = useToast();
    const [currencies, setCurrency] = useState([]);
    const [countries, setCountry] = useState([]);


    const logoFile = watch("logo");
    const faviconFile = watch("favicon");

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        console.log(data);
        try {
            const res = await api.post("owner/save/business/setting", data, {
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

    const getBusinesData = async () => {
        const res = await api.get(`owner/get/business/data`);
        const business = res.data.data;
        reset({
            currency_id: business.currency_id,
            default_thanks_message: business.default_thanks_message,
            name: business.name,
            email: business.email,
            phone: business.phone,
            address: business.address,
            city: business.city,
            state: business.state,
            zip_code: business.zip_code,
            country_id: business.country_id,
            tax_percent: business.tax_percent,
            start_date: business.start_date,
            tax_number_1: business.tax_number_1,
            tax_type: business.tax_type,
            default_profit_percent: business.default_profit_percent,
            default_sales_discount: business.default_sales_discount,
            terms: business.terms,
            round_number: business.round_number,
            service_select_type: business.service_select_type,
            default_delivey_days: business.default_delivey_days,
            mark_auto_delivery: business.mark_auto_delivery,
            select_salesman: business.select_salesman,
            invoice_type: business.invoice_type,
        });

    };

    const getCurrency = async () => {
        const res = await api.get(`owner/get/currencies`);
        setCurrency(res.data);
    };
    
    const getCountry = async () => {
        const res = await api.get(`owner/get/countries`);
        setCountry(res.data);
    };

    useEffect(() => {
        getBusinesData();
        getCurrency();
        getCountry();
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
                                to={OWNER_DASHBOARD_PATH}
                            >
                                {t("dashboard")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbItem isCurrentPage>
                            <BreadcrumbLink as={ReactRouterLink} to="#">
                                {t("owner_list")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                    </Breadcrumb>
                </CardBody>
            </Card>

            <Box
                mx="auto"
                mt={10}
                p={8}
                bg="white"
                boxShadow="md"
                borderRadius="2xl"
                _dark={{ bg: "gray.800" }}
            >
                <Heading size="lg" mb={6} textAlign="center">
                    {t("business_settings")}
                </Heading>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <SimpleGrid columns={[1, 2]} spacing={6}>
                        <FormControl isRequired>
                            <FormLabel>{t('business_name')}</FormLabel>
                            <Input
                                placeholder="Enter business name"
                                {...register("name", { required: true, maxLength: 20 })}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('email')}</FormLabel>
                            <Input
                                type="email"
                                placeholder="Business email"
                                {...register("email", { required: true })}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('phone')}</FormLabel>
                            <Input placeholder="Phone number" {...register("phone", { required: true, maxLength: 20 })} />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('address')}</FormLabel>
                            <Input
                                placeholder="Street address"
                                {...register("address", { required: true, maxLength: 50 })}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('city')}</FormLabel>
                            <Input placeholder="City" {...register("city", { required: true, maxLength: 50 })} />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('state')}</FormLabel>
                            <Input placeholder="State" {...register("state", { required: true, maxLength: 50 })}  />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('zip_code')}</FormLabel>
                            <Input placeholder="Zip code" {...register("zip_code", { required: true, maxLength: 10 })} />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('country')}</FormLabel>
                            <Select
                                placeholder="Select country"
                                name="country_id"
                                {...register("country_id", {
                                    required: true,
                                })}
                            >
                                {countries.map((country) => (
                                    <option key={country.id} value={country.id}>
                                        {country.name}
                                    </option>
                                ))}
                            </Select>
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
                        

                        <FormControl>
                            <FormLabel>{t('tax_percent')}</FormLabel>
                            <Input
                                type="number"
                                placeholder="Tax %"
                                {...register("tax_percent", { required: false, maxLength: 50 })}
                            />
                        </FormControl>

                        <FormControl>
                            <FormLabel>{t('tax_number_1')}</FormLabel>
                            <Input
                                placeholder="Enter tax number"
                                {...register("tax_number_1", { required: false, maxLength: 50 })}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('tax_type')}</FormLabel>
                            <Select
                                placeholder="Select tax type"
                                name="tax_type"
                                {...register("tax_type", { required: true, maxLength: 50 })}
                            >
                                <option value="inclusive">Inclusive</option>
                                <option value="exclusive">Exclusive</option>
                            </Select>
                        </FormControl>

                        <FormControl>
                            <FormLabel>{t('default_profit_percent')} (%)</FormLabel>
                            <Input
                                type="number"
                                placeholder="Default profit percent"
                                {...register("default_profit_percent", { required: false, maxLength: 50 })}
                            />
                        </FormControl>

                        <FormControl>
                            <FormLabel>Default Sales Discount (%)</FormLabel>
                            <Input
                                type="number"
                                placeholder="Default discount"
                                {...register("default_sales_discount", { required: false, maxLength: 50 })}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('default_delivey_days')}</FormLabel>
                            <Input
                                type="number"
                                placeholder="Number of days"
                                {...register("default_delivey_days", { required: true, maxLength: 50 })}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('invoice_type')}</FormLabel>
                            <Select
                                placeholder="Select invoice type"
                                name="invoice_type"
                                {...register("invoice_type", { required: true, maxLength: 50 })}
                            >
                                <option value="a4">A4</option>
                                <option value="80mm">80mm</option>
                                <option value="58mm">58mm</option>
                            </Select>
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('mark_auto_delivery')}</FormLabel>
                            <Select
                                placeholder="Select option"
                                {...register("mark_auto_delivery", { required: true, maxLength: 50 })}
                            >
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </Select>
                        </FormControl>
                        
                        <FormControl isRequired>
                            <FormLabel>{t('round_number')}</FormLabel>
                            <Select
                                placeholder="Select option"
                                {...register("round_number", { required: true, maxLength: 50 })}
                            >
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </Select>
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('service_select_type')}</FormLabel>
                            <Select
                                placeholder="Select type"
                                {...register("service_select_type", { required: true, maxLength: 50 })}
                            >
                                <option value="single">Single</option>
                                <option value="multiple">Multiple</option>
                            </Select>
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('select_salesman')}</FormLabel>
                            <Select
                                placeholder="Select salesman"
                                {...register("select_salesman", { required: true, maxLength: 50 })}
                            >
                                <option value="mandatory">Mandatory</option>
                                <option value="optional">Optional</option>
                            </Select>
                        </FormControl>

                        <FormControl>
                            <FormLabel>{t('favicon')}</FormLabel>
                            <Input type="file" name="favicon" {...register("favicon", { required: false })} />
                        </FormControl>

                        <FormControl>
                            <FormLabel>{t('logo')}</FormLabel>
                            <Input type="file" name="logo" {...register("logo", { required: false })} />
                        </FormControl>
                    </SimpleGrid>

                    <Stack spacing={4} mt={6}>
                        <FormControl isRequired>
                            <FormLabel>{t('default_thanks_message')}</FormLabel>
                            <Textarea
                                placeholder="Enter default thanks message"
                                {...register("default_thanks_message", { required: true })}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>{t('terms')}</FormLabel>
                            <Textarea placeholder="Enter terms" {...register("terms", { required: true })} />
                        </FormControl>
                    </Stack>

                    <HStack spacing={4} mt={6}>
                        <Button
                            type="button"
                            as={ReactRouterLink}
                            to={OWNER_DASHBOARD_PATH}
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
            </Box>
        </>
    );
};

export default Setting;
