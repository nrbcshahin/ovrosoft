using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ovrosoft.Entity.Database;
using Ovrosoft.Helper.Models;

namespace Ovrosoft.Api.Areas.Tools
{
    [ApiController]
    [Route("web/tools")]
    public class ToolsController : ControllerBase
    {
        private readonly DbEntities _entities;

        public ToolsController(DbEntities entities)
        {
            _entities = entities;
        }

        [HttpPost]
        [Route("tools-list")]
        public async Task<IActionResult> ToolsList([FromBody] MenuParam param)
        {
            var parentId = await _entities.Menus
                    .Where(x => x.Url == param.Url)
                    .AsNoTracking()
                    .Select(x => x.MenuId)
                    .FirstOrDefaultAsync();




            return Ok(new
            {
                Success = true,
            });
        }
    }
}
