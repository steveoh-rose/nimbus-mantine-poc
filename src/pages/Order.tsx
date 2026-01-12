import { ChevronRight, Cancel } from "@console/nimbus-assets/icons/app";
import {
  Breadcrumbs,
  Anchor,
  Flex,
  Container,
  Stack,
  Title,
  Text,
  Box,
  Divider,
  Fieldset,
  TextInput,
  Checkbox,
  Alert,
  Button,
} from "@mantine/core";
import { theme } from "@/theme";

const breadCrumbsItems = [
  { title: "Marketplace", href: "#" },
  { title: "Products", href: "#" },
  { title: "Connectivity", href: "#" },
  { title: "Layer 2 (Point-to-Point)", href: "#" },
  { title: "New Order", href: "#" },
].map((item, index) => (
  <Anchor href={item.href} key={index}>
    {item.title}
  </Anchor>
));

function Order() {
  return (
    <Flex direction={"column"} gap={"lg"} pt={"md"}>
      <Breadcrumbs separator={<ChevronRight />} separatorMargin={"sm"}>
        {breadCrumbsItems}
      </Breadcrumbs>
      <Container>
        <Box>
          <Stack mt={"xl"} align="center">
            <Title size={"h2"} tt="uppercase">
              Configure your order
            </Title>
            <Text>
              Select product details to calculate a price before proceeding to
              payment.
            </Text>
          </Stack>
        </Box>
        <Container maw={460}>
          <Stack w={"100%"} mt={"xl"}>
            <Box>
              <Title size="h4">Order details</Title>
              <Divider mt="sm" />
            </Box>
            <Text size={"sm"}>
              Please provide some details to help you identify your order.
            </Text>
            <Fieldset variant="unstyled">
              <TextInput label="Order name" required pb="md" />
              <TextInput label="Customer reference number" />
            </Fieldset>
          </Stack>
          <Stack w={"100%"} mt={"xl"}>
            <Box>
              <Title size="h4">Payment method</Title>
              <Divider mt="sm" mb="md" />
              <Text fw={"bold"}>Invoice</Text>
              <Text>An invoice will be issued at the start of each month.</Text>
            </Box>
          </Stack>
          <Stack w={"100%"} mt={"xl"}>
            <Box>
              <Title size="h4">Terms and Conditions</Title>
              <Divider mt="sm" mb="md" />
              <Checkbox.Group
                defaultValue={["react"]}
                label="I have read, understood and accept the following:"
              >
                <Stack mt="xs">
                  <Checkbox
                    label={
                      <>
                        <Anchor
                          href="https://mantine.dev"
                          target="_blank"
                          inherit
                        >
                          Terms of use;
                        </Anchor>
                      </>
                    }
                    value={"1"}
                  />
                  <Checkbox
                    label={
                      <>
                        <Anchor
                          href="https://mantine.dev"
                          target="_blank"
                          inherit
                        >
                          The specific Terms for Console Connect{" "}
                          {"<insert service>"}
                        </Anchor>
                        ; and
                      </>
                    }
                    value={"2"}
                  />
                  <Checkbox
                    label={
                      <>
                        The ordering or purchase of any products or services
                        through this online account is subject to: (i) any
                        existing service contract between Console Connect and
                        Customer (i.e.: the registered company); or (ii) in the
                        absence of an existing service contract, Console
                        Connect’s general terms and conditions set out at{" "}
                        <Anchor
                          href="https://www.consoleconnect.com/legal/msa-terms-and-conditions/"
                          target="_blank"
                          inherit
                        >
                          https://www.consoleconnect.com/legal/msa-terms-and-conditions/
                        </Anchor>{" "}
                        in effect as of the date that the order is placed, and I
                        agree to be bound by the terms of the existing service
                        contract or the general terms and conditions, as the
                        case may be.
                      </>
                    }
                    value={"3"}
                    mb={"md"}
                  />
                  {/* using custom variant created in src/theme/foundations/variantColorResolver.ts */}
                  <Alert variant="info">
                    By clicking 'Order', I agree to be billed{" "}
                    {"<recurring charge>"} per month by invoice from
                    {"<billing entity>"} starting on service commencement.
                  </Alert>
                  {/* using exported custom color */}
                  <Alert variant="filled" color="sky.8">
                    By clicking ‘Order’, I agree to be billed a minimum $XX.xx
                    by monthly invoice from {"<billing entity>"} for a period of
                    12 months starting on service commencement.
                  </Alert>
                </Stack>
              </Checkbox.Group>
            </Box>
            <Button fullWidth mt="lg" mb="lg">
              Order
            </Button>
            {/* importing color from theme */}
            <Button
              fullWidth
              color={theme.colors?.gray?.[8]}
              variant="outline"
              leftSection={<Cancel />}
            >
              Cancel
            </Button>
          </Stack>
        </Container>
      </Container>
    </Flex>
  );
}

export { Order };
