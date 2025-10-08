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
import { PLAN_LIST_PATH, DASHBOARD_PATH } from "../../router";
import { useParams } from "react-router-dom";
import { Link as ReactRouterLink } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";
import { Controller } from "react-hook-form";

const PlanEdit = () => {
    const { register, handleSubmit, reset, control } = useForm({
        defaultValues: {
            pickup_delivery_enabled: 0,
            sms_notification_enabled: 0,
            email_notification_enabled: 0,
            multi_branch_enabled: 0,
            inventory_module_enabled: 0,
            reporting_enabled: 0,
        },
    });
    const { t } = useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const toast = useToast();
    const navigate = useNavigate();
    const { id } = useParams();

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            const res = await api.put(`superadmin/plans/${id}`, data);

            reset();

            toast({
                position: "bottom-right",
                title: res.data.message,
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            navigate(`${PLAN_LIST_PATH}`);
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
        const res = await api.get(`superadmin/plans/${id}/edit`);
        const plan = res.data.data;
        reset({
            plan_name: plan.plan_name,
            price: plan.price,
            duration: plan.duration,
            billing_cycle: plan.billing_cycle,
            number_of_orders: plan.number_of_orders,
            number_of_customers: plan.number_of_customers,
            number_of_staff_user: plan.number_of_staff_user,
            number_of_business_location: plan.number_of_business_location,
            pickup_delivery_enabled: plan.pickup_delivery_enabled,
            sms_notification_enabled: plan.sms_notification_enabled,
            email_notification_enabled: plan.email_notification_enabled,
            multi_branch_enabled: plan.multi_branch_enabled,
            inventory_module_enabled: plan.inventory_module_enabled,
            reporting_enabled: plan.reporting_enabled,
            trial_days: plan.trial_days,
            support_level: plan.support_level,
            status: plan.status,
            id: plan.id,
        });
    };

    useEffect(() => {
        getPlan();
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
                                to={PLAN_LIST_PATH}
                            >
                                {t("plan_list")}
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                    </Breadcrumb>
                </CardBody>
            </Card>

            <Box>
                <Card shadow="md" borderRadius="2xl">
                    <CardHeader>
                        <Flex mb={4} justifyContent="space-between">
                            <Heading size="md">{t("edit_plan")}</Heading>
                            <Button
                                colorScheme="teal"
                                as={ReactRouterLink}
                                display={{ base: "none", md: "inline-flex" }}
                                px={4}
                                py={2}
                                to={PLAN_LIST_PATH}
                                whiteSpace="normal"
                                textAlign="center"
                            >
                                {t("plan_list")}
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
                                    <FormLabel>{t("plan_name")}</FormLabel>
                                    <Input
                                        {...register("plan_name", {
                                            required: true,
                                        })}
                                        placeholder="Enter plan name"
                                    />
                                    <Input
                                        {...register("id", { required: true })}
                                        type="hidden"
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("price")}</FormLabel>
                                    <Input
                                        {...register("price", {
                                            required: true,
                                        })}
                                        type="number"
                                        placeholder="500.00"
                                    />
                                </FormControl>
                            </SimpleGrid>

                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl isRequired>
                                    <FormLabel>{t("duration")}</FormLabel>
                                    <Input
                                        {...register("duration", {
                                            required: true,
                                        })}
                                        type="number"
                                        placeholder="30"
                                    />
                                </FormControl>

                                <FormControl isRequired>
                                    <FormLabel>{t("billing_cycle")}</FormLabel>
                                    <Select
                                        {...register("billing_cycle", {
                                            required: true,
                                        })}
                                        defaultValue="monthly"
                                    >
                                        <option value="days">Days</option>
                                        <option value="months">Months</option>
                                        <option value="years">Years</option>
                                    </Select>
                                </FormControl>
                            </SimpleGrid>

                            {/* Limits */}
                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl isRequired>
                                    <FormLabel>
                                        {t("number_of_order")}
                                    </FormLabel>
                                    <Input
                                        {...register("number_of_orders")}
                                        type="number"
                                        placeholder="100"
                                    />
                                </FormControl>

                                <FormControl>
                                    <FormLabel>
                                        {t("number_of_customer")}
                                    </FormLabel>
                                    <Input
                                        {...register("number_of_customers")}
                                        type="number"
                                        placeholder="100"
                                    />
                                </FormControl>
                            </SimpleGrid>

                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl>
                                    <FormLabel>
                                        {t("number_of_staff")}
                                    </FormLabel>
                                    <Input
                                        {...register("number_of_staff_user")}
                                        type="number"
                                        placeholder="2"
                                    />
                                </FormControl>

                                <FormControl>
                                    <FormLabel>
                                        {t("number_of_location")}
                                    </FormLabel>
                                    <Input
                                        {...register(
                                            "number_of_business_location"
                                        )}
                                        type="number"
                                        placeholder="2"
                                    />
                                </FormControl>
                            </SimpleGrid>

                            {/* SaaS Controls */}
                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl>
                                    <FormLabel>{t("trial_days")}</FormLabel>
                                    <Input
                                        {...register("trial_days")}
                                        type="number"
                                        placeholder="7"
                                    />
                                </FormControl>

                                <FormControl>
                                    <FormLabel>{t("support_level")}</FormLabel>
                                    <Select
                                        {...register("support_level")}
                                        defaultValue="basic"
                                    >
                                        <option value="basic">Basic</option>
                                        <option value="priority">
                                            Priority
                                        </option>
                                        <option value="premium">Premium</option>
                                    </Select>
                                </FormControl>
                            </SimpleGrid>

                            <FormControl mt={4}>
                                <FormLabel>{t("status")}</FormLabel>
                                <Select
                                    {...register("status")}
                                    defaultValue="active"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </Select>
                            </FormControl>

                            {/* Feature Toggles */}
                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl display="flex" alignItems="center">
                                    <FormLabel mb="0">
                                        {t("pickup_delivery")}
                                    </FormLabel>
                                    <Controller
                                        name="pickup_delivery_enabled"
                                        control={control}
                                        defaultValue={0}
                                        render={({ field }) => (
                                            <Switch
                                                isChecked={field.value === 1}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.checked ? 1 : 0
                                                    )
                                                }
                                            />
                                        )}
                                    />
                                </FormControl>

                                <FormControl display="flex" alignItems="center">
                                    <FormLabel mb="0">
                                        {t("sms_notification")}
                                    </FormLabel>
                                    <Controller
                                        name="sms_notification_enabled"
                                        control={control}
                                        defaultValue={0}
                                        render={({ field }) => (
                                            <Switch
                                                isChecked={field.value === 1}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.checked ? 1 : 0
                                                    )
                                                }
                                            />
                                        )}
                                    />
                                </FormControl>
                            </SimpleGrid>

                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl display="flex" alignItems="center">
                                    <FormLabel mb="0">
                                        {t("email_notification")}
                                    </FormLabel>
                                    <Controller
                                        name="email_notification_enabled"
                                        control={control}
                                        defaultValue={0}
                                        render={({ field }) => (
                                            <Switch
                                                isChecked={field.value === 1}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.checked ? 1 : 0
                                                    )
                                                }
                                            />
                                        )}
                                    />
                                </FormControl>

                                <FormControl display="flex" alignItems="center">
                                    <FormLabel mb="0">
                                        {t("multi_branch")}
                                    </FormLabel>
                                    <Controller
                                        name="multi_branch_enabled"
                                        control={control}
                                        defaultValue={0}
                                        render={({ field }) => (
                                            <Switch
                                                isChecked={field.value === 1}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.checked ? 1 : 0
                                                    )
                                                }
                                            />
                                        )}
                                    />
                                </FormControl>
                            </SimpleGrid>

                            <SimpleGrid
                                columns={{ base: 1, md: 2 }}
                                spacing={6}
                                mt={4}
                            >
                                <FormControl display="flex" alignItems="center">
                                    <FormLabel mb="0">
                                        {t("inventory_module")}
                                    </FormLabel>
                                    <Controller
                                        name="inventory_module_enabled"
                                        control={control}
                                        defaultValue={0}
                                        render={({ field }) => (
                                            <Switch
                                                isChecked={field.value === 1}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.checked ? 1 : 0
                                                    )
                                                }
                                            />
                                        )}
                                    />
                                </FormControl>

                                <FormControl display="flex" alignItems="center">
                                    <FormLabel mb="0">
                                        {t("reporting")}
                                    </FormLabel>
                                    <Controller
                                        name="reporting_enabled"
                                        control={control}
                                        defaultValue={0}
                                        render={({ field }) => (
                                            <Switch
                                                isChecked={field.value === 1}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.checked ? 1 : 0
                                                    )
                                                }
                                            />
                                        )}
                                    />
                                </FormControl>
                            </SimpleGrid>

                            <HStack spacing={4} mt={6}>
                                <Button
                                    type="button"
                                    as={ReactRouterLink}
                                    to={PLAN_LIST_PATH}
                                    colorScheme="orange"
                                    flex={1}
                                    onClick={() => console.log("Cancelled")}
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

export default PlanEdit;
