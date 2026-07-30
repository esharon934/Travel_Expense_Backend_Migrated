async function forwardRequest() {
    try {
        // 1. Read the HTTP destination created in Step 1
        // Format: readDestination("package.path", "destinationFileName")
        var dest = await $.net.http.readDestination("travelexpense_backend.services", "travelexpensedest");
        
        // 2. Initialize the HTTP client
        var client = new $.net.http.Client();
        
        // 3. Create the web request (HTTP Method, Path relative to destination or pathPrefix)
        var req = new $.web.WebRequest($.net.http.GET, "/travelexpense.xsodata/$metadata");
        
        // 4. Send the request via the client
        client.request(req, dest);
        
        // 5. Get the response from the target service
        var response = await client.getResponse();
        
        // 6. Return the status and body back to the caller (e.g., UI5 Frontend)
        $.response.status = response.status;
        $.response.contentType = response.contentType || "application/xml";
        await $.response.setBody(response.body.asString());

    } catch (e) {
        $.response.status = $.net.http.INTERNAL_SERVER_ERROR;
        $.response.contentType = "application/json";
        await $.response.setBody(JSON.stringify({ "error": e.toString() }));
    }
}

// Execute the function
await forwardRequest();
export default {forwardRequest};
